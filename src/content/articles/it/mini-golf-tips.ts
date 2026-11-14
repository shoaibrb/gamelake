import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "consigli-minigolf",
  game: "minigolf",
  title: "Consigli per il minigolf: come migliorare e vincere",
  seoTitle: "Consigli minigolf: come migliorare e vincere | GameLake",
  description:
    "Consigli di minigolf per abbassare il punteggio: controlla la velocità, gioca di sponda, leggi i pendii, scegli il momento con mulini e ostacoli in movimento, usa bene gli oggetti e gioca sicuro vicino alle buche nel terreno.",
  published: "2026-11-08",
  updated: "2026-11-15",
  answer:
    "Per migliorare a minigolf, controlla prima di tutto la **velocità**: una pallina che arriva piano entra, una veloce prende il bordo e scappa via. Usa le **sponde** (la pallina lascia la sponda più o meno con lo stesso angolo con cui arriva), leggi i **pendii** prima di tirare, scegli il **momento** giusto con mulini e ostacoli in movimento e gioca **sicuro** lontano da buche nel terreno e bordi aperti. Due putt battono sempre una penalità.",
  sections: [
    {
      heading: "1. Prima la velocità, poi la mira",
      blocks: [
        {
          type: "p",
          text: "La maggior parte dei colpi si perde per la velocità, non per la direzione. La buca prende solo una pallina che rotola piano, e più è lenta più buca può usare: un tiro morbido un po' storto può ancora entrare, mentre uno veloce e ben centrato può toccare il bordo e proseguire.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
              alt: "Buca 2 del Parco delle Siepi, Porta del mulino, vista dall'alto: un prato a strisce con una siepe al centro e una porta a mulino nella siepe, la partenza in basso e la buca con la bandiera rossa in alto. Una linea tratteggiata verde lime va dalla partenza, dritta attraverso la porta, fino in buca.",
              caption: "Arriva piano: la pallina cade.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 90, power: 95, tone: "bad" }] },
              alt: "La stessa buca. Una linea tratteggiata arancione sale dritta attraverso la porta, passa sopra la buca e si ferma subito dietro, dove un anello arancione segna la pallina.",
              caption: "Un po' più forte sulla stessa linea: tocca il bordo della buca e tira dritto.",
            },
          ],
        },
        {
          type: "p",
          text: "Cerca di far fermare la pallina qualche pallina oltre la buca, se la manchi. Così anche l'errore ti lascia un tocchetto facile. Si chiama **avvicinare** il putt, ed è così che i bravi giocatori evitano i tre putt. La freccia mostra solo direzione e forza (verde, giallo, rosso), non dove si ferma la pallina, quindi allena presto la sensibilità del trascinamento.",
        },
      ],
    },
    {
      heading: "2. Rimbalza sulle sponde",
      blocks: [
        {
          type: "p",
          text: "Quando la buca è dopo una curva o dietro qualcosa, non cercare di infilarti nel passaggio. Usa la sponda come uno specchio: la pallina esce più o meno con lo stesso angolo con cui entra. Scegli il punto della sponda che manda la pallina verso la buca, mira lì e lascia che sia la sponda a girarla.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "garden", hole: 4, shots: [{ angle: 7.375, power: 64.9 }] },
          alt: "Buca 4 del Parco delle Siepi, Corsia dei tosaerba, vista dall'alto: un prato attraversato da due siepi, ognuna con un varco al centro, e tosaerba che vanno su e giù. Una linea tratteggiata verde lime parte dalla partenza a sinistra, rimbalza a zigzag sui bordi in basso e in alto del prato, supera i tosaerba e finisce nella buca a destra.",
          caption:
            "Buca 4, Corsia dei tosaerba: invece di passare di fronte tra i tosaerba, questo tiro rimbalza a zigzag sui bordi del prato e cade in buca.",
        },
        {
          type: "tip",
          text: "Ogni rimbalzo toglie un po' di velocità alla pallina, quindi un tiro di sponda vuole un po' più di forza di un tiro dritto della stessa lunghezza. I respingenti sono diversi: rilanciano la pallina con velocità in più, quindi tira vicino a loro solo se vuoi usarli.",
        },
      ],
    },
    {
      heading: "3. Leggi la pendenza prima di tirare",
      blocks: [
        {
          type: "p",
          text: "Le colline tirano la pallina in discesa per tutto il tempo che ci sta sopra, e una pallina non resta mai ferma su un pendio: se si ferma a metà salita, torna giù. In salita serve più forza di quanto pensi, in discesa molta meno. Una collina toglie velocità in salita e la restituisce in discesa, quindi dosa la forza per tutto il percorso, non solo per la prima salita. Picco Gelato è pieno di colline.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 5, shots: [{ angle: 5, power: 100 }, { angle: 5, power: 90, tone: "bad" }] },
          alt: "Buca 5 di Picco Gelato, Collina dell'igloo, vista dall'alto: un campo innevato in basso con respingenti, un lungo pendio fino a un altopiano con un anello di igloo intorno alla buca, con la porta rivolta verso la partenza, e una palla di neve che attraversa l'altopiano. Una linea tratteggiata verde lime sale il pendio e si ferma sull'altopiano davanti all'igloo. Una arancione sulla stessa linea si spegne sul pendio e torna giù, finendo in un anello arancione.",
          caption:
            "Buca 5, Collina dell'igloo. Il tiro verde lime ha abbastanza velocità per salire. Quello arancione è un po' troppo piano: sale, si ferma e torna giù.",
        },
        {
          type: "p",
          text: "Gli acceleratori (le piastre arancioni con le frecce) spingono la pallina dove puntano le frecce. Il ghiaccio di Picco Gelato quasi non frena la pallina, quindi tira molto più piano di quanto sembri. Sabbia, aiuole, cumuli di neve e la gelatina viola di Città Neon fermano la pallina subito, quindi cerca una linea che li eviti.",
        },
      ],
    },
    {
      heading: "4. Scegli il momento con mulini, girandole e ostacoli in movimento",
      blocks: [
        {
          type: "p",
          text: "Le pale del mulino scendono davanti al passaggio e respingono la pallina se sono in mezzo quando arriva. Non tirare appena sei pronto: guarda le pale fare un giro e tira in modo che la pallina arrivi al passaggio quando sono alzate. Ricorda che la pallina ci mette un attimo ad arrivare, quindi tiri prima che il passaggio si apra, non quando si apre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 90, shots: [{ angle: 89, power: 78, tick: 0 }] },
              alt: "Buca 2 del Parco delle Siepi vista dall'alto: una siepe al centro con una porta a mulino aperta. Una linea tratteggiata verde lime va dalla partenza, dritta attraverso la porta, fino in buca.",
              caption: "Al momento giusto: le pale sono alzate quando la pallina arriva al passaggio, e prosegue fino in buca.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 293, shots: [{ angle: 89, power: 78, tick: 200, tone: "bad" }] },
              alt: "La stessa porta a mulino, ora chiusa. Una linea tratteggiata arancione sale dalla partenza fino alla porta e torna giù sul prato, finendo in un anello arancione poco sopra la partenza.",
              caption: "Lo stesso tiro un attimo dopo: le pale sono giù quando la pallina arriva e la rimandano indietro.",
            },
          ],
        },
        {
          type: "p",
          text: "Le girandole girano a velocità costante, e tosaerba, carrelli, barre laser, palle di neve e pupazzi di neve vanno avanti e indietro su un percorso fisso: guardane uno fare andata e ritorno, poi tira in modo che la pallina passi subito dopo che si è spostato. Un urto non dà penalità, conta solo il colpo.",
        },
      ],
    },
    {
      heading: "5. Gioca sicuro vicino a buche nel terreno e bordi",
      blocks: [
        {
          type: "p",
          text: "Una buca nel terreno ti costa il tiro e un colpo di penalità, e rigiochi dallo stesso punto; lo stesso vale per una pallina che vola fuori dal percorso. Quando la linea verso la buca passa vicino a una buca nel terreno o a un bordo aperto, di solito conviene tirare dal lato sicuro e farne due piuttosto che rischiare per farne uno. I ponti stretti sono questione di mira: allinea bene prima di lasciare. I varchi nel cordolo di un gradino sono un'altra cosa: scendere al livello di sotto non costa nulla ed è spesso la scorciatoia.",
        },
      ],
    },
    {
      heading: "6. Usa gli oggetti al momento giusto",
      blocks: [
        {
          type: "p",
          text: "Passa in una cassa ? per prendere un oggetto. La tua sacca ne tiene tre, quindi usali invece di tenerli per sempre. Tocca un oggetto per attivarlo sul prossimo putt.",
        },
        {
          type: "ul",
          items: [
            "**Pallina fantasma:** attraversa respingenti, mulini e ostacoli in movimento per un putt. Tienila per Porta del mulino, Corsia dei tosaerba o una buca piena di palle di neve, dove elimina del tutto il problema del tempo.",
            "**Buca calamita:** la buca attira la pallina da più lontano. Perfetta sui putt lunghi che altrimenti potresti solo avvicinare.",
            "**Pallina appiccicosa:** si ferma prima. Usala sul ghiaccio di Picco Gelato o in un tiro in discesa, dove una pallina troppo veloce scivola oltre o scappa via.",
            "**Mulligan:** ripeti l'ultimo putt. Tienilo per il tiro finito in una buca nel terreno o andato troppo lungo.",
          ],
        },
      ],
    },
    {
      heading: "7. Guarda prima di tirare",
      blocks: [
        {
          type: "p",
          text: "Ogni buca si apre con una vista d'insieme: usa quei secondi per individuare le buche nel terreno, i varchi nei cordoli, i pendii e la linea migliore. Poi trascina lontano dalla pallina per girare la telecamera, e pizzica o usa la rotellina per avvicinarti a un passaggio stretto. Premi 🔭 per guardare avanti nel percorso e ⟲ per tornare alla pallina. Vedere una curva di lato spesso mostra una sponda che da dietro la pallina non vedresti.",
        },
      ],
    },
    {
      heading: "8. Come preparare una buca in uno",
      blocks: [
        {
          type: "ul",
          items: [
            "**Scegli le buche.** La buca in uno è realistica sulle buche con una linea pulita, come Porta del mulino quando la porta è aperta o Salto della mesa dal trampolino. Sulle buche piene di ostacoli in movimento, gioca per il par.",
            "**Prima trova la linea,** poi regola la forza. Immagina la pallina che si ferma poco oltre la buca.",
            "**Usa le sponde.** Un rimbalzo su una sponda o una siepe può trasformare un due in un uno, come nella Corsia dei tosaerba.",
            "**Ripeti quello che ha funzionato.** Ogni percorso è uguale ogni volta che lo giochi, quindi ricorda il tiro che è entrato l'ultima volta (e quando l'hai tirato).",
          ],
        },
      ],
    },
    {
      heading: "9. Allenati con Insegnami",
      blocks: [
        {
          type: "p",
          text: "Nel [Minigolf](/it/giochi/minigolf/) di GameLake, premi **Insegnami** e Hops la tartaruga prepara un tiro con la vera fisica del gioco, disegna la linea sul percorso e ti spiega perché funziona: per esempio che la collina toglie velocità in salita e la restituisce in discesa, o quando tirare perché la pallina arrivi al mulino con il passaggio aperto. Tocca **Usa il tiro di Hops** per giocarlo e guarda cosa succede, poi prova tu il prossimo. Un giro in cui Insegnami ti ha aiutato conta come allenamento, quindi non vale per il tuo record.",
        },
        {
          type: "p",
          text: "Comincia in Facile, poi passa a Medio e Difficile, prova tutti e quattro i percorsi e gioca la Sfida del giorno per confrontare il tuo punteggio con quello di tutti. Sei alle prime armi? Comincia dalle [regole del minigolf](/it/guide/regole-minigolf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è il segreto del minigolf?",
      "Controllare la velocità. Una pallina che rotola piano cade in buca anche se è un po' storta, mentre una veloce tocca il bordo e tira dritto. Cerca di fermarti appena oltre la buca e usa le sponde per i tiri di rimbalzo.",
    ],
    [
      "Come si fa un tiro di sponda nel minigolf?",
      "Pensa alla sponda come a uno specchio: la pallina esce più o meno con lo stesso angolo con cui arriva. Mira al punto della sponda che manda la pallina verso la buca e aggiungi un po' di forza per ogni rimbalzo.",
    ],
    [
      "Come si fa una buca in uno nel minigolf?",
      "Scegli buche corte con la linea libera o un solo rimbalzo facile, trova prima la linea e poi tira quanto basta perché la pallina si fermi poco oltre la buca.",
    ],
    [
      "Come si supera il mulino?",
      "Guarda le pale fare un giro, poi tira in modo che la pallina arrivi al passaggio quando sono alzate. La pallina ci mette un attimo ad arrivare, quindi tira poco prima che il passaggio si apra. Su GameLake una pala respinge solo la pallina, senza penalità, e una Pallina fantasma passa dritta.",
    ],
    [
      "Bisogna tirare forte nel minigolf?",
      "Di solito no. I tiri decisi servono in salita, per uscire dalla sabbia o per le sponde lunghe, ma una pallina troppo veloce supera la buca e può cadere in una buca nel terreno o volare giù da un bordo.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
