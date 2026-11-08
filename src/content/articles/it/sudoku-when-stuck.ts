import type { TranslatedArticle } from "../types";

const pad = (rows: string[]) => rows.join("").padEnd(81, ".");

const article: TranslatedArticle = {
  source: "sudoku-when-stuck",
  slug: "trucchi-sudoku",
  game: "sudoku",
  title: "Bloccato in un Sudoku? 6 tecniche per sbloccarti",
  seoTitle: "Sudoku: cosa fare quando sei bloccato, 6 tecniche | GameLake",
  description:
    "Bloccato in un Sudoku medio o difficile? Cerca i singoli, scrivi i candidati, poi usa coppie nude, coppie nascoste e coppie puntanti. Con schemi.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Quando il Sudoku non ti regala più numeri facili, **scrivi tutti i candidati** nelle caselle vuote e cerca gli schemi nelle note: un **singolo nascosto** (un numero che può stare in una sola casella di una riga, colonna o riquadro), una **coppia nuda** (due caselle che possono contenere solo gli stessi due numeri), una **coppia nascosta** o una **coppia puntante** (un numero confinato a una sola linea dentro un riquadro). Ognuna elimina candidati finché non ne resta uno solo.",
  sections: [
    {
      heading: "Prima di tutto: sei davvero bloccato?",
      blocks: [
        {
          type: "p",
          text: "Quasi sempre un momento di stallo è solo una mossa facile che ti è sfuggita. Prima di passare alle tecniche avanzate, fai un controllo attento:",
        },
        {
          type: "ol",
          items: [
            "**Scorri ogni numero da 1 a 9** su tutti e nove i riquadri. È facile saltare un numero che hai già controllato, ma ogni nuovo inserimento cambia il quadro.",
            "**Controlla righe, colonne e riquadri con due o tre buchi.** Elenca cosa manca e prova ogni casella libera.",
            "**Guarda il numero che hai piazzato più volte.** Se sulla griglia ci sono otto 4, il nono di solito si trova in fretta.",
          ],
        },
        {
          type: "p",
          text: "Se giochi su carta, cerca anche eventuali errori: un solo numero sbagliato all'inizio può far sembrare impossibile tutta la griglia. Se non conosci ancora le basi (scansione e singoli), parti da [come si gioca a Sudoku](/it/guide/come-si-gioca-a-sudoku/).",
        },
      ],
    },
    {
      heading: "1. Scrivi i candidati",
      blocks: [
        {
          type: "p",
          text: "I candidati (detti anche segni a matita o note) sono i numeretti che elencano cosa può ancora essere ogni casella vuota. Per ogni casella vuota scrivi tutti i numeri che non sono già nella sua riga, colonna o riquadro. Sembra lento, ma nei Sudoku medi e difficili quasi ogni tecnica funziona cercando schemi in queste note.",
        },
        {
          type: "ul",
          items: [
            "Scrivi le note sempre nella stessa posizione (1 in alto a sinistra, 9 in basso a destra) così gli schemi si vedono meglio.",
            "Quando inserisci un numero, **cancellalo subito** dalle note di tutte le caselle della sua riga, colonna e riquadro. Le note non aggiornate causano la maggior parte degli errori.",
            "Su GameLake attiva **Note** per scrivere i candidati a matita.",
          ],
        },
      ],
    },
    {
      heading: "2. Singoli nascosti nelle note",
      blocks: [
        {
          type: "p",
          text: "Con le note a posto, controlla ogni riga, colonna e riquadro cercando un numero che compare nelle note di **una sola casella**. Quel numero deve andare lì, anche se la casella ha altri candidati. I singoli nascosti sono spesso invisibili senza note e ovvi con le note.",
        },
      ],
    },
    {
      heading: "3. Coppie nude",
      blocks: [
        {
          type: "p",
          text: "Se due caselle della stessa riga, colonna o riquadro hanno **esattamente gli stessi due candidati**, per esempio 2 e 7, allora quei due numeri devono stare in quelle due caselle, uno per casella. Non sai ancora quale sia quale, ma sai che **nessun'altra casella di quella riga può essere 2 o 7**. Cancellali da tutte le altre caselle della riga.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["1..5.8..9"]),
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: {
              "0,1": "27",
              "0,2": "27",
              "0,4": "2346",
              "0,6": "367",
              "0,7": "3467",
            },
            strike: { "0,4": "2", "0,6": "7", "0,7": "7" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Una riga di un Sudoku con i candidati. Due caselle evidenziate possono essere solo 2 o 7. Nelle altre caselle vuote della riga i 2 e i 7 sono barrati.",
          caption:
            "Le due caselle evidenziate si dividono il 2 e il 7, quindi 2 e 7 escono dal resto della riga (barrati in arancione).",
        },
        {
          type: "p",
          text: "Lo stesso ragionamento vale per tre caselle che condividono tre candidati (una **terna nuda**), per esempio {3,4}, {4,7} e {3,7}: insieme esauriscono 3, 4 e 7.",
        },
      ],
    },
    {
      heading: "4. Coppie nascoste",
      blocks: [
        {
          type: "p",
          text: "Una coppia nascosta è l'immagine speculare. Se due numeri compaiono nelle note di **sole due stesse caselle** di una riga, colonna o riquadro, quelle caselle devono contenere proprio quei due numeri, quindi puoi **cancellare tutti gli altri candidati** da quelle due caselle.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["8.2......", ".5.......", "..9......"]),
            window: { r: 0, c: 0, h: 3, w: 3 },
            notes: {
              "0,1": "1367",
              "1,0": "347",
              "1,2": "347",
              "2,0": "347",
              "2,1": "1467",
            },
            strike: { "0,1": "37", "2,1": "47" },
            highlight: ["0,1", "2,1"],
          },
          alt: "Un riquadro 3×3 con cinque caselle vuote. I numeri 1 e 6 compaiono solo in due caselle evidenziate, quindi gli altri loro candidati (3, 7 e 4, 7) sono barrati e in ciascuna restano 1 e 6.",
          caption:
            "In questo riquadro 1 e 6 possono stare solo nelle due caselle evidenziate, quindi quelle caselle non possono essere altro.",
        },
      ],
    },
    {
      heading: "5. Coppie puntanti (riquadro e linea)",
      blocks: [
        {
          type: "p",
          text: "Guarda dentro un riquadro dove può andare un certo numero. Se tutte le caselle possibili si trovano sulla **stessa riga** (o sulla stessa colonna), allora quel numero deve stare su quella riga dentro questo riquadro, quindi **non può comparire altrove su quella riga** fuori dal riquadro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["9..3..1..", ".6..8..2.", ".57...9.."]),
            window: { r: 0, c: 0, h: 3, w: 9 },
            notes: {
              "0,1": "48",
              "0,2": "248",
              "1,0": "13",
              "1,2": "13",
              "2,0": "28",
              "0,4": "456",
              "0,5": "457",
              "0,7": "458",
              "0,8": "5678",
            },
            strike: { "0,4": "4", "0,5": "4", "0,7": "4" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Le prime tre righe di un Sudoku con i candidati. Nel riquadro di sinistra il 4 è candidato solo in due caselle della riga in alto. Quindi il 4 è barrato dalle altre caselle della riga in alto nei riquadri centrale e di destra.",
          caption:
            "Nel riquadro di sinistra il 4 può stare solo nella riga in alto. Quindi il 4 della riga in alto è in quel riquadro e ogni altro 4 di quella riga si può barrare.",
        },
        {
          type: "p",
          text: "Funziona anche al contrario (a volte si chiama **riduzione riquadro-linea**): se tutti i candidati di un numero in una **riga** cadono dentro un solo riquadro, togli quel numero dal resto del riquadro.",
        },
      ],
    },
    {
      heading: "6. Un metodo per i Sudoku difficili",
      blocks: [
        {
          type: "ol",
          items: [
            "Inserisci prima tutti i numeri facili, senza note.",
            "Scrivi i candidati per ogni casella vuota.",
            "Cerca singoli nascosti e singoli nudi nelle note.",
            "Cerca coppie nude, poi coppie nascoste, in ogni riga, colonna e riquadro.",
            "Cerca coppie puntanti e riduzioni riquadro-linea per ogni numero.",
            "Ogni volta che elimini qualcosa, torna al punto 3: le eliminazioni di solito creano nuovi singoli.",
          ],
        },
        {
          type: "p",
          text: "I Sudoku molto difficili richiedono a volte schemi più avanzati, come l'**X-Wing** (un numero confinato alle stesse due colonne in due righe diverse), ma padroneggia prima le tecniche qui sopra: sono quelle che userai in quasi tutti i Sudoku medi e difficili.",
        },
        {
          type: "tip",
          text: "Fai una pausa. Tornare dopo qualche minuto spesso fa saltare all'occhio un singolo che ti era sfuggito, perché smetti di rileggere le stesse caselle nello stesso ordine.",
        },
        {
          type: "p",
          text: "Su GameLake i Sudoku Medio sono pensati per richiedere le coppie e quelli Difficile le tecniche riquadro-linea come quelle viste sopra, così puoi allenare ogni passaggio al livello giusto. Se sei davvero bloccato, il pulsante **Suggerimento** ti spiega il prossimo passo logico invece di limitarsi a riempire un numero.",
        },
      ],
    },
  ],
  faq: [
    [
      "Cosa si fa quando si è bloccati in un Sudoku?",
      "Ricontrolla ogni numero da 1 a 9, poi scrivi i candidati e cerca singoli nascosti, coppie nude, coppie nascoste e coppie puntanti. Ognuna toglie opzioni finché una casella ne ha una sola.",
    ],
    [
      "Conviene andare a tentativi nel Sudoku quando si è bloccati?",
      "Meglio evitare. Un Sudoku fatto bene ha una sola soluzione che si trova con la logica. Tirare a indovinare rischia di creare un errore che noterai solo molto più tardi.",
    ],
    [
      "Cos'è una coppia nuda nel Sudoku?",
      "Due caselle della stessa riga, colonna o riquadro con gli stessi due candidati e nient'altro. Quei due numeri si possono togliere da tutte le altre caselle di quell'unità.",
    ],
    [
      "Cos'è una coppia puntante?",
      "Quando le uniche caselle possibili di un numero in un riquadro stanno tutte su una riga o colonna, il numero deve andare lì, quindi si può togliere dal resto di quella riga o colonna fuori dal riquadro.",
    ],
    [
      "Come si risolvono i Sudoku difficili?",
      "Usa tutti i candidati a matita e procedi con metodo tra coppie, coppie puntanti e riduzioni riquadro-linea. Dopo ogni eliminazione ricontrolla se sono comparsi nuovi singoli.",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "how-to-win-solitaire",
  ],
};

export default article;
