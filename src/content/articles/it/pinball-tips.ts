import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "trucchi-flipper",
  game: "pinball",
  title: "Trucchi per il Flipper: come giocare meglio",
  seoTitle: "Trucchi per il Flipper: come giocare meglio | GameLake",
  description:
    "Trucchi per il flipper che funzionano subito: una paletta alla volta, blocca la palla, mira con la paletta, alza il moltiplicatore e sfrutta il multiball.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare meglio a flipper, **smetti di premere tutte e due le palette insieme**, **blocca la palla** su una paletta alzata per poter mirare e impara **in quale punto della paletta** colpirla per mandarla dove vuoi. Poi gioca con le regole: **alza il moltiplicatore presto** a ogni palla, usa il salvapalla per rischiare e tieni i tiri migliori per il **multiball**, dove ci sono i jackpot.",
  sections: [
    {
      heading: "1. Premi una paletta sola, non tutte e due",
      blocks: [
        {
          type: "p",
          text: "L'abitudine più comune dei principianti è premere entrambi i pulsanti ogni volta che la palla scende. Così alzi anche la paletta dal lato opposto senza motivo e lasci un varco da cui la palla può scivolare via. Guarda da che parte arriva la palla e premi solo quella paletta.",
        },
        {
          type: "p",
          text: "E ancora: non colpire la palla appena compare in fondo. Una palla che scende da una corsia laterale o rimbalza su uno slingshot spesso arriva piano. Aspettala.",
        },
      ],
    },
    {
      heading: "2. Blocca la palla, poi mira",
      blocks: [
        {
          type: "p",
          text: "Una paletta alzata è un ripiano. Se la tieni su mentre la palla ci cade sopra, la palla scivola lungo la paletta e si ferma nell'angolo dove la paletta incontra la corsia laterale. Questa si chiama **cradle** (culla), ed è l'abilità più utile del flipper: con la palla ferma puoi respirare, guardare cosa è acceso e scegliere il tiro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 155, y: 898 }],
            shots: [
              {
                pts: [
                  [89, 700],
                  [89, 845],
                  [120, 863],
                  [146, 882],
                ],
              },
            ],
            labels: ["inlanes"],
          },
          alt: "La parte bassa del tavolo da flipper. Una linea tratteggiata dorata segue la palla lungo la corsia sinistra fino alla paletta sinistra alzata, dove la palla si ferma nell'angolo tra paletta e corsia.",
          caption:
            "Tieni la paletta alzata quando arriva la palla: rotola nell'angolo e si ferma.",
        },
        {
          type: "tip",
          text: "Premi **Insegnami** sotto il tavolo e Hops mira insieme a te: cerchia il prossimo tiro da fare, mette un puntino dorato sulla paletta dove deve stare la palla e mostra **FLIP!** al momento giusto. Il tavolo va anche un po' più piano. Le partite con aiuto sono allenamento, quindi non contano per i record.",
        },
        {
          type: "p",
          text: "Per tirare da una cradle, lascia il pulsante: la paletta si abbassa, la palla comincia a rotolare lungo di essa e tu premi di nuovo quando arriva nel punto che vuoi (vedi il prossimo trucco). Ci vogliono un po' di tentativi per prendere il tempo, quindi allenati in modalità Facile.",
        },
      ],
    },
    {
      heading: "3. Il punto della paletta decide dove va la palla",
      blocks: [
        {
          type: "p",
          text: "Una paletta non manda tutte le palle nello stesso posto. Sul tavolo di GameLake, una palla colpita dalla paletta sinistra va così:",
        },
        {
          type: "ul",
          items: [
            "**Dalla base al centro:** quasi dritta verso l'alto, nei tre bersagli a caduta. Quando sono abbattuti, lo stesso tiro prosegue nel Vortice Stellare.",
            "**Appena oltre il centro:** in alto e verso destra, nei bersagli M-O-O-N.",
            "**Vicino alla punta:** più piatta e di traverso sul tavolo, nella buca ai piedi della corsia del Telescopio, che spara la palla su per la corsia e attorno alla parte alta.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 192, y: 916 },
              { x: 214, y: 930 },
              { x: 229, y: 940 },
            ],
            shots: [
              {
                pts: [
                  [200, 892],
                  [244, 712],
                  [279, 562],
                ],
              },
              {
                pts: [
                  [224, 906],
                  [309, 705],
                  [404, 464],
                ],
              },
              {
                pts: [
                  [244, 916],
                  [343, 773],
                  [428, 655],
                  [477, 622],
                  [477, 330],
                ],
              },
            ],
            labels: ["drops", "whirlpool", "light"],
          },
          alt: "Il tavolo da flipper intero con tre palle sulla paletta sinistra a riposo: vicino al perno, a metà e vicino alla punta. Dalla palla vicina al perno una freccia dorata punta quasi dritta verso i bersagli a caduta, con il Vortice Stellare oltre; dalla palla centrale una freccia punta in alto a destra verso i bersagli M-O-O-N; dalla palla vicina alla punta una freccia più piatta attraversa il tavolo e cade nella buca ai piedi della corsia del Telescopio a destra, poi sale dritta lungo la corsia.",
          caption:
            "Tre tiri dalla paletta sinistra, tracciati con la fisica del gioco.",
        },
        {
          type: "p",
          text: "La paletta destra è l'immagine speculare: dalla base al centro manda la palla in alto a sinistra, nella **Baia della Cometa**, la cui apertura la guarda (il centro della paletta è il tiro più pulito), e vicino alla punta la manda di traverso nella buca ai piedi dell'**orbita sinistra**. Siccome una palla in cradle rotola dalla base verso la punta quando abbassi la paletta, premere **prima** dà il tiro dritto verso l'alto e premere **dopo** dà il tiro di traverso. Impara i tempi delle due orbite e le missioni diventano molto più facili.",
        },
      ],
    },
    {
      heading: "4. I tiri difficili: le corsie laterali",
      blocks: [
        {
          type: "p",
          text: "L'orbita sinistra e la corsia del Telescopio sono i tiri più difficili del tavolo e due dei più pagati (1.000 e 2.000; 3.000 e 4.000 in multiball). Sono **tiri incrociati**: la corsia del Telescopio, a destra, si fa con la paletta **sinistra**, e l'orbita sinistra con la paletta **destra**. Servono tiri piatti, quindi partono dalla parte esterna della paletta, verso la punta. I colpi vicino alla base vanno invece ripidi: dalla paletta destra nella Baia della Cometa, da quella sinistra nei bersagli a caduta, nel Vortice Stellare e in M-O-O-N.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 216, y: 932 },
              { x: 308, y: 932 },
            ],
            shots: [
              {
                pts: [
                  [224, 914],
                  [323, 763],
                  [440, 580],
                  [477, 612],
                  [477, 300],
                ],
              },
              {
                pts: [
                  [300, 914],
                  [201, 763],
                  [84, 580],
                  [47, 612],
                  [47, 300],
                ],
              },
            ],
            labels: ["scoops", "light", "orbits"],
          },
          alt: "Il tavolo da flipper intero con due tiri incrociati. Da una palla sulla parte esterna della paletta sinistra, una freccia dorata attraversa il tavolo fino alla piastra tratteggiata ai piedi della corsia del Telescopio a destra, poi sale dritta lungo la corsia. Da una palla sulla parte esterna della paletta destra, una freccia speculare attraversa fino alla piastra ai piedi dell'orbita sinistra e poi sale per quella corsia. Le etichette indicano le due buche, la corsia del Telescopio e l'orbita.",
          caption: "I due tiri incrociati, tracciati con la fisica del gioco: ognuno finisce in una buca che spara la palla su per la corsia.",
        },
        {
          type: "p",
          text: "Non devi per forza centrare la corsia. Ogni corsia ha una **buca** ai suoi piedi con una piastra tratteggiata davanti: porta la palla sulla piastra e cade nel buco, aspetta un attimo e viene sparata dritta su per la corsia, fino in cima e oltre. Vale esattamente come un'orbita completa. (Una palla che torna giù da una corsia scivola oltre la sua buca.)",
        },
        {
          type: "ol",
          items: [
            "**Blocca la palla** sulla paletta che fa il tiro: la sinistra per la corsia del Telescopio, la destra per l'orbita sinistra. Tienila alzata finché la palla non si ferma nell'angolo vicino alla corsia laterale.",
            "**Lascia andare.** La paletta si abbassa e la palla comincia a rotolare verso la punta.",
            "**Premi quando la palla è a circa due terzi del percorso**, poco prima della punta. Troppo presto e colpisci M-O-O-N (paletta sinistra) o la Baia della Cometa (paletta destra); troppo tardi e manchi il tiro.",
            "**Mira alla piastra tratteggiata**, non alla cima della corsia: al resto pensa la buca.",
          ],
        },
        {
          type: "tip",
          text: "La finestra di tempo è breve, e anche un buon colpo su una palla in movimento riesce nella corsia laterale solo una volta su quattro circa, quindi blocca la palla prima, quando puoi, e allenati in modalità Facile. Premi **Insegnami** e Hops mette un puntino dorato sulla paletta nel punto da cui premere.",
        },
      ],
    },
    {
      heading: "5. Alza prima il moltiplicatore",
      blocks: [
        {
          type: "p",
          text: "Ogni punto sul tavolo viene moltiplicato per il moltiplicatore, da ×1 fino a ×5, e si azzera quando la palla va persa. Per questo le quattro **corsie S-T-A-R** in alto sono il miglior bersaglio iniziale a ogni palla: accendile tutte e quattro per salire di un livello.",
        },
        {
          type: "tip",
          text: "Ogni colpo di paletta sposta le corsie accese di un posto di lato. Quando la palla sta tornando verso l'alto, tocca una paletta per far scivolare una corsia spenta sotto di lei.",
        },
        {
          type: "p",
          text: "Un jackpot vale 7.500 a ×1 ma 37.500 a ×5, quindi un minuto speso sulle corsie prima di puntare al multiball si ripaga molte volte.",
        },
      ],
    },
    {
      heading: "6. Fai lo skill shot e usa il salvapalla",
      blocks: [
        {
          type: "p",
          text: "Mentre la palla aspetta sul lanciatore, una corsia in alto lampeggia. Centrarla al lancio vale **5.000** e accende contemporaneamente una corsia per il moltiplicatore. Quando ci riesci, ricorda quanto hai tirato la molla e ripeti la stessa tirata: la stessa tirata manda la palla alla stessa corsia.",
        },
        {
          type: "p",
          text: "Subito dopo il lancio è attivo il **salvapalla** (la luce tra le palette lampeggia): 15 secondi in Facile, 8 in Medio, 4 in Difficile. È il momento per i tiri rischiosi come le orbite, perché perdere la palla ancora non costa niente.",
        },
      ],
    },
    {
      heading: "7. Sappi dove si perdono le palle",
      blocks: [
        {
          type: "p",
          text: "Le palle si perdono dritte al centro, tra le palette, e giù per le **outlane**, i canali esterni su ciascun lato (quello destro corre accanto alla corsia del lanciatore). Il centro lo difendi con le palette. Le outlane no, tranne che con i **kickback**: una luce accesa ai piedi di una outlane rimanda la palla in su una volta. I tiri a orbita sono sicuri al ritorno: una palla che scende da un'orbita rotola lungo una guida fino alla corsia laterale, non alla outlane.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [42, 700],
                  [42, 800],
                  [42, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [482, 700],
                  [482, 800],
                  [482, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [262, 800],
                  [262, 890],
                  [262, 975],
                ],
                bad: true,
              },
            ],
            labels: ["outlanes", "kickbacks", "drain"],
          },
          alt: "La parte bassa del tavolo da flipper con tre frecce arancioni: una lungo la outlane sinistra accanto alla parete del mobile, una lungo la outlane destra accanto alla corsia del lanciatore e una dritta tra le palette nel buco. Le etichette indicano la outlane destra, la sua luce kickback e il buco.",
          caption:
            "Dove si perdono le palle. Un kickback acceso salva una palla dalla sua outlane.",
        },
        {
          type: "p",
          text: "Comporre **M-O-O-N** con i quattro bersagli a destra accende entrambi i kickback, quindi in Medio e Difficile conviene farlo presto a ogni palla. In Facile i kickback partono accesi e si riaccendono da soli.",
        },
      ],
    },
    {
      heading: "8. Sfrutta il multiball",
      blocks: [
        {
          type: "p",
          text: "Abbatti i tre bersagli a caduta per accendere il blocco del Vortice Stellare, poi manda una palla nel Vortice Stellare per bloccarla. Fallo tre volte e parte il multiball con il jackpot acceso. Tira nel Vortice Stellare per il **jackpot**; dopo ognuno, fai un'**orbita** o un tiro nella **Baia della Cometa** per riaccenderlo, poi torna al Vortice Stellare.",
        },
        {
          type: "p",
          text: "Con tre palle che rimbalzano è facile andare nel panico. Prova così: **blocca una palla in cradle** su una paletta e tienila lì mentre giochi le altre con l'altra paletta. Quando le cose si calmano, tira la palla bloccata dove ti serve. Il salvapalla di 12 secondi all'inizio del multiball rende gratis le prime perdite.",
        },
      ],
    },
    {
      heading: "9. Segui le missioni e concatena i combo",
      blocks: [
        {
          type: "p",
          text: "La barra sopra il tavolo mostra la missione in corso, e ognuna paga un bonus da 5.000 fino a 50.000. Le missioni ti portano sui tiri che contano, in un ordine sensato: prima le corsie, poi la Baia della Cometa, il Vortice Stellare, la corsia del Telescopio, M-O-O-N e infine **Cielo di Mezzanotte**, dove ogni orbita, tiro nella Baia della Cometa e nel Vortice Stellare vale 10.000 per 40 secondi. I progressi non si perdono quando la palla va persa, quindi continua a fare un passo alla volta.",
        },
        {
          type: "p",
          text: "Le orbite, la Baia della Cometa, il Vortice Stellare, M-O-O-N e la fila di bersagli a caduta contano tutti come **tiri grossi**. Falne due a meno di 4 secondi l'uno dall'altro e fai un combo che vale 500 × il numero del combo, e il conteggio continua a salire finché la catena prosegue. Il Vortice Stellare è un buon inizio: trattiene la palla un attimo e poi la spara giù verso la paletta sinistra, pronta per il tiro successivo.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come posso migliorare in fretta a flipper?",
      "Premi solo la paletta verso cui sta arrivando la palla, impara a bloccare la palla su una paletta alzata e poi allena un tiro finché non riesci a farlo apposta. Queste tre abitudini fanno salire il punteggio più di qualsiasi altra cosa.",
    ],
    [
      "Bisogna premere le due palette insieme?",
      "Di solito no. Premerle entrambe alza la paletta che non ti serve e apre un varco da cui la palla può scivolare via. Premi solo il lato dove si trova la palla.",
    ],
    [
      "Come si mira a flipper?",
      "Scegliendo in che punto della paletta si trova la palla quando premi. Sul tavolo di GameLake, vicino alla base la manda quasi dritta verso l'alto e vicino alla punta la manda di traverso sul tavolo. Blocca prima la palla, poi abbassa la paletta e premi di nuovo al momento giusto.",
    ],
    [
      "Come faccio ad arrivare alle corsie laterali?",
      "Usa il tiro incrociato: la paletta sinistra per la corsia del Telescopio a destra, la paletta destra per l'orbita sinistra. Blocca la palla, lasciala rotolare lungo la paletta e premi quando è a circa due terzi della strada verso la punta. La palla deve solo raggiungere la piastra tratteggiata in fondo alla corsia: la buca la cattura e la spara su per la corsia e attorno alla parte alta.",
    ],
    [
      "Cos'è una cradle nel flipper?",
      "Tenere una paletta alzata in modo che la palla si fermi nell'angolo tra la paletta e la corsia laterale. Ferma l'azione e ti dà il tempo di mirare il tiro successivo.",
    ],
    [
      "Si può dare una spinta al tavolo su GameLake?",
      "No, in questo gioco non ci sono spinte né tilt, quindi non puoi salvare o perdere una palla scuotendo il tavolo. Quel compito lo fanno il kickback e il salvapalla.",
    ],
    [
      "Qual è un buon punteggio a flipper su GameLake?",
      "Dipende dal livello. In Medio, 10.000 punti valgono una stella, 50.000 due stelle e 150.000 tre stelle. Il tavolo del giorno usa gli obiettivi del livello Medio.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
