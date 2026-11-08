import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "consigli-minigolf",
  game: "minigolf",
  title: "Consigli per il minigolf: come migliorare e vincere",
  seoTitle: "Consigli minigolf: come migliorare e vincere | GameLake",
  description:
    "Consigli minigolf per abbassare il punteggio: controlla la velocità, usa le sponde, leggi le pendenze, sincronizza mulini e tronchi e gioca sicuro vicino all'acqua.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per migliorare a minigolf, controlla prima di tutto la **velocità**: una pallina che arriva piano cade in buca, una veloce salta sopra la buca. Usa le **sponde** per i tiri di rimbalzo (la pallina esce dalla sponda con lo stesso angolo con cui è arrivata), leggi le **pendenze** prima di tirare, **sincronizza** il tiro con mulini e ostacoli mobili e gioca **sicuro** lontano dall'acqua. Due colpi sono sempre meglio di un tuffo.",
  sections: [
    {
      heading: "1. Prima la velocità, poi la mira",
      blocks: [
        {
          type: "p",
          text: "La maggior parte dei colpi si perde per la velocità, non per la direzione. La buca cattura solo una pallina che rotola piano, e più rotola piano più spazio ha per entrare: un tiro dolce un po' fuori linea può comunque curvare dentro, mentre uno veloce preso in pieno centro può saltare la buca e proseguire.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 272, power: 70 }],
              },
              alt: "Una buca dritta con le sponde. Una linea tratteggiata lime va dal punto di partenza dritta fino alla buca.",
              caption: "Se arriva piano, la pallina cade dentro.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 271, power: 77.5, tone: "bad" }],
              },
              alt: "La stessa buca. Una linea tratteggiata arancione supera la buca e si ferma oltre, vicino alla sponda di fondo.",
              caption:
                "Un po' più forte sulla stessa linea: salta sopra la buca.",
            },
          ],
        },
        {
          type: "p",
          text: "Cerca di far fermare la pallina uno o due palline oltre la buca, se la manchi. Così anche l'errore lascia un tocco facile. Si chiama **lag** del putt, ed è come i giocatori bravi evitano il terzo colpo.",
        },
      ],
    },
    {
      heading: "2. Rimbalza sulle sponde",
      blocks: [
        {
          type: "p",
          text: "Quando la buca è dietro un angolo, non cercare di infilarti di forza. Usa la sponda come uno specchio: la pallina esce con lo stesso angolo con cui è entrata. Scegli un punto della sponda a metà strada tra te e la buca (in senso speculare), miralo e lascia che sia la sponda a fare la curva.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "m5",
            shots: [{ angle: 227, power: 95 }],
          },
          alt: "Una buca in pietra con le sponde e un blocco di muro al centro che nasconde la buca. Una linea tratteggiata lime sale dal punto di partenza fino alla sponda di sinistra, rimbalza e gira attorno al blocco fino alla buca.",
          caption:
            "Il blocco nasconde la buca, quindi rimbalza sulla sponda di sinistra: la pallina esce con lo stesso angolo e rotola attorno fino in buca.",
        },
        {
          type: "tip",
          text: "I rimbalzi fanno perdere un po' di velocità a ogni sponda, quindi un tiro con due rimbalzi richiede molta più forza di un tiro diretto della stessa lunghezza.",
        },
      ],
    },
    {
      heading: "3. Leggi la pendenza prima di tirare",
      blocks: [
        {
          type: "p",
          text: "Rampe e colline spingono la pallina in discesa per tutto il tempo che ci rotola sopra. In salita serve più forza di quanto pensi, e se non basta la pallina torna indietro. In discesa ne serve molta meno. Quando la pendenza taglia la tua linea, mira dal lato alto e lascia che la pendenza porti la pallina verso la buca.",
        },
        {
          type: "p",
          text: "In GameLake le frecce dipinte sulla pendenza mostrano da che parte spinge, e scivolano lentamente verso il basso.",
        },
      ],
    },
    {
      heading: "4. Sincronizza il tiro con mulini e ostacoli mobili",
      blocks: [
        {
          type: "p",
          text: "Le pale dei mulini e i tronchi mobili rimandano indietro la pallina se sono in mezzo quando arriva. Non tirare appena sei pronto: guarda l'ostacolo fare un giro, conta il ritmo e tira in modo che la pallina arrivi al varco subito dopo il passaggio della pala o del tronco. Ricorda che alla pallina serve un attimo per arrivarci.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 85,
                shots: [{ angle: 242.5, power: 87.5, tick: 0 }],
              },
              alt: "Una buca con le sponde e un tronco che scorre al centro. Una linea tratteggiata lime va dal punto di partenza alla sponda di sinistra, rimbalza dietro il tronco ed entra in buca.",
              caption:
                "Con il rimbalzo sulla sponda di sinistra, la pallina supera il tronco ed entra.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 69,
                shots: [{ angle: 257, power: 87.5, tick: 0, tone: "bad" }],
              },
              alt: "La stessa buca. Una linea tratteggiata arancione va dal punto di partenza contro il tronco e torna indietro verso la partenza.",
              caption:
                "Dritto nello stesso momento: il tronco è in mezzo e la rimanda indietro.",
            },
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 72,
                rows: [2, 10],
                shots: [{ angle: 242, power: 72.5, tick: 0 }],
              },
              alt: "Una buca divisa da un muro di pietra con il mozzo di un mulino al centro e un varco per lato. Una linea tratteggiata lime passa dal varco di sinistra tra le pale.",
              caption:
                "Con il tempo giusto, la pallina passa nel varco tra le pale.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 67,
                rows: [2, 10],
                shots: [{ angle: 244, power: 47.5, tick: 0, tone: "bad" }],
              },
              alt: "Lo stesso mulino. Una linea tratteggiata arancione, più morbida, arriva al varco mentre una pala scende e la rimanda indietro.",
              caption:
                "Più piano, quindi più tardi: arriva prima una pala e la respinge.",
            },
          ],
        },
      ],
    },
    {
      heading: "5. Gioca sicuro vicino all'acqua",
      blocks: [
        {
          type: "p",
          text: "L'acqua ti costa il tiro più un colpo di penalità, e rigiochi dallo stesso punto. Quando la linea verso la buca costeggia un bordo aperto, di solito conviene tirare verso il centro sicuro del green e fare due colpi piuttosto che puntare tutto su uno. Tieni i tiri audaci per le buche circondate da sponde.",
        },
        {
          type: "p",
          text: "I moli stretti e i ponti di pietra sono questione di mira, quindi prenditi un attimo per allineare bene la freccia. I paraurti, invece, scagliano via la pallina con forza: non tirare vicino a loro a meno che tu non voglia usarli.",
        },
      ],
    },
    {
      heading: "6. Sabbia: aggira l'ostacolo o tira più forte",
      blocks: [
        {
          type: "p",
          text: "La sabbia ferma la pallina molto in fretta. Attraversarla raramente funziona, quindi cerca una linea che la aggiri, spesso con un rimbalzo su una sponda laterale. Se finisci nella sabbia, tira molto più forte del solito per uscirne.",
        },
      ],
    },
    {
      heading: "7. Come preparare una buca in uno",
      blocks: [
        {
          type: "ul",
          items: [
            "**Scegli le buche.** Gli assi sono realistici sulle buche corte con una linea libera o un solo rimbalzo. Sulle buche lunghe con l'acqua, punta al par.",
            "**Trova prima la linea,** poi valuta la forza. Immagina la pallina che si ferma un po' oltre la buca.",
            "**Usa la sponda di fondo.** Sulle buche con un muro subito dietro, una pallina un po' troppo veloce può rimbalzare indietro e cadere comunque.",
            "**Ripeti ciò che ha funzionato.** Su un percorso che rigiochi (come Facile, Medio e Difficile di GameLake), ricorda il tiro che è andato dentro l'ultima volta.",
          ],
        },
      ],
    },
    {
      heading: "8. Allenati con Insegnami",
      blocks: [
        {
          type: "p",
          text: "Nel [Minigolf](/it/giochi/minigolf/) di GameLake, premi **Insegnami** e Hops la tartaruga prova centinaia di tiri con la vera fisica del gioco, tiene quelli che funzionano anche se la tua mano trema un po' e disegna sul percorso la linea e la forza migliori. Ti spiega anche perché: «Rimbalza sulla sponda di sinistra, così torna rotolando verso la buca. Quella linea passa oltre il tronco.» Tocca **Tira** per giocarla (sulle buche con tronchi o mulini Hops aspetta il momento che aveva pianificato) e guarda cosa succede, poi prova tu il prossimo. Un giro con Insegnami conta come allenamento, quindi non entra nel tuo miglior punteggio né nella Classifica.",
        },
        {
          type: "p",
          text: "Inizia da Facile, dove una linea tratteggiata mostra dove parte a rotolare ogni tiro, poi passa a Medio e Difficile e prova il percorso Ogni giorno per confrontare il tuo punteggio con quello di tutti gli altri. Sei alle prime armi? Parti da [come si gioca a minigolf](/it/guide/regole-minigolf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è il segreto del minigolf?",
      "Il controllo della velocità. Una pallina che rotola piano cade in buca anche se è un po' fuori linea, mentre una veloce salta la buca. Cerca di fermarti appena oltre la buca e usa le sponde per i rimbalzi.",
    ],
    [
      "Come si fa un tiro di rimbalzo a minigolf?",
      "Tratta la sponda come uno specchio: la pallina esce con lo stesso angolo con cui colpisce. Mira al punto della sponda che manda la pallina verso la buca e aggiungi un po' di forza per ogni rimbalzo.",
    ],
    [
      "Come si fa una buca in uno a minigolf?",
      "Scegli buche corte con una linea libera o un solo rimbalzo facile, trova prima la linea, poi tira abbastanza forte da fermarti un po' oltre la buca. Un muro subito dietro la buca può fermare una pallina un po' troppo veloce.",
    ],
    [
      "Come si supera il mulino?",
      "Guarda le pale fare un giro, poi tira in modo che la pallina arrivi al varco subito dopo il passaggio di una pala. In GameLake una pala ti rimanda solo indietro la pallina, senza penalità.",
    ],
    [
      "A minigolf bisogna tirare forte?",
      "Di solito no. I tiri decisi servono in salita, per uscire dalla sabbia o per i rimbalzi lunghi, ma una pallina troppo veloce salta la buca e può finire in acqua.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
