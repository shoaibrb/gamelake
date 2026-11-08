import type { TranslatedArticle } from "../types";

const pond = (seat: number) => [-1, -1, -1, -1].map((p) => ({ seat, p }));

const article: TranslatedArticle = {
  source: "how-to-play-ludo",
  slug: "regole-ludo",
  game: "ludo",
  title: "Regole di Non t'arrabbiare (Ludo): come si gioca e come vincere",
  seoTitle: "Regole di Non t'arrabbiare (Ludo) e trucchi | GameLake",
  description:
    "Le regole di Non t'arrabbiare in parole semplici: il 6 per partire, le catture, le caselle sicure, tre 6 di fila e il tiro esatto per arrivare, più consigli per vincere.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "A Non t'arrabbiare (Ludo) giocano da 2 a 4 giocatori: ognuno fa correre quattro pedine intorno al tabellone e poi su per la propria corsia colorata fino al centro. Serve un **6** per far uscire una pedina, il 6 ti dà un altro tiro (ma tre 6 di fila ti fanno perdere il turno), se finisci su un avversario lo rimandi alla base a meno che non sia su una **stella o su una casella di partenza**, e per arrivare servono il **tiro esatto**. Vince chi porta a casa per primo tutte e quattro le pedine.",
  sections: [
    {
      heading: "Il tabellone e l'obiettivo",
      blocks: [
        {
          type: "p",
          text: "Il tabellone è un percorso a croce di **52 caselle** che gira intorno a quattro basi colorate (su GameLake, quattro stagni). Ogni giocatore ha quattro pedine che aspettano nella propria base. Accanto a ogni base c'è la **casella di partenza** di quel colore, e dal bordo del tabellone una **corsia finale** di cinque caselle del tuo colore porta al triangolo al centro.",
        },
        {
          type: "p",
          text: "Ogni pedina fa lo stesso viaggio: esce sulla sua casella di partenza, fa un giro completo del percorso in senso orario, poi sale per la sua corsia finale e arriva al centro. Contando la casella di partenza, sono 51 caselle sul percorso comune, 5 nella corsia finale e l'ultimo passo verso casa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 0 },
              { seat: 0, p: -1 },
              { seat: 0, p: -1 },
              { seat: 0, p: -1 },
              ...pond(1),
              ...pond(2),
              ...pond(3),
            ],
            route: { seat: 0, from: 0, to: 55 },
          },
          alt: "Un tabellone di Non t'arrabbiare con quattro stagni colorati. Una pedina rosa è sulla casella di partenza rosa sotto il centro, e dei puntini verde lime tracciano il suo percorso: in senso orario intorno a tutto il tracciato, poi su per la corsia rosa verso il centro.",
          caption:
            "Il viaggio del rosa: dalla casella di partenza, in senso orario per tutto il giro, poi su per la corsia rosa fino al centro.",
        },
      ],
    },
    {
      heading: "Le regole di Non t'arrabbiare, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Uscire.** Al tuo turno tira il dado. Serve un **6** per portare una pedina dalla base alla tua casella di partenza.",
            "**Muovere.** Muovi una pedina in avanti del numero uscito. Non puoi dividere il tiro tra due pedine. Se nessuna pedina può muoversi, passi il turno.",
            "**Tirare un 6.** Dopo aver mosso, un 6 ti dà un altro tiro. Ma se tiri **tre 6 di fila**, il turno finisce subito e il terzo 6 non si gioca.",
            "**Catturare.** Se la tua pedina finisce la mossa su una casella con una pedina avversaria, quella torna alla base e deve tirare un 6 per uscire di nuovo. Se atterri su due pedine avversarie dello stesso colore, le rimandi indietro entrambe.",
            "**Caselle sicure.** Le pedine su una **stella** o su una qualsiasi **casella di partenza** non possono essere catturate. Colori diversi possono condividere queste caselle.",
            "**Tornare a casa.** Dopo un giro, svolta nella tua corsia finale. Nessun altro può entrarci, quindi lì le pedine sono al sicuro. Per arrivare al centro serve il **numero esatto**: se il tiro è troppo alto, muovi un'altra pedina.",
            "**Vincere.** Vince il primo giocatore che porta a casa tutte e quattro le pedine.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 8 },
              { seat: 2, p: 34 },
              { seat: 1, p: 4 },
              ...pond(3),
            ],
            showSafe: true,
          },
          alt: "Il tabellone di Non t'arrabbiare con otto caselle cerchiate di verde lime: le quattro caselle di partenza colorate e le quattro stelle. Una pedina rosa e una gialla condividono la stella sul braccio sinistro del tabellone.",
          caption:
            "Le otto caselle sicure: quattro partenze e quattro stelle. Rosa e giallo possono condividere la stella e lì nessuno dei due può essere catturato.",
        },
      ],
    },
    {
      heading: "Come funziona Non t'arrabbiare su GameLake",
      blocks: [
        {
          type: "p",
          text: "GameLake usa le regole qui sopra **senza blocchi**: due tue pedine sulla stessa casella non impediscono il passaggio a nessuno, e un avversario che ci finisce sopra (fuori da una casella sicura) le manda a casa entrambe. Catturare o arrivare a casa non dà un tiro in più; solo il 6 lo dà.",
        },
        {
          type: "p",
          text: "Scegli **Facile**, **Medio** o **Difficile** per giocare contro da uno a tre bot (Hops la tartaruga, Pip la papera e Shelly la lumaca), oppure **Sullo stesso telefono** per passarvi un solo dispositivo in due, tre o quattro. Tocca il dado per tirare e tocca una pedina luminosa per muoverla; se è possibile una sola mossa, parte da sola. Attiva **Insegnami** e Hops ti indica a ogni turno una buona mossa e ti spiega perché, per esempio che porta a casa, cattura o toglie una pedina dal pericolo.",
        },
      ],
    },
    {
      heading: "Consigli per vincere",
      blocks: [
        {
          type: "h3",
          text: "1. Fai uscire presto le pedine",
        },
        {
          type: "p",
          text: "Quando tiri un 6, far uscire una nuova pedina è spesso l'uso migliore, soprattutto all'inizio. Più pedine ci sono sul percorso, più scelte hai a ogni tiro successivo, e hai meno probabilità di essere costretto a una brutta mossa.",
        },
        {
          type: "h3",
          text: "2. Stai fuori dalla zona di pericolo",
        },
        {
          type: "p",
          text: "Un avversario può colpirti solo se finisce esattamente sulla tua casella, quindi le caselle pericolose sono le **sei davanti a ogni pedina avversaria**. Prima di muovere, guarda dietro la casella su cui stai per atterrare. Se un avversario è da una a sei caselle indietro, ha una probabilità concreta di fare il numero che gli serve.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 3, p: 16 },
              { seat: 0, p: 7 },
            ],
            danger: { seat: 3, p: [17, 18, 19, 20, 22] },
            route: { seat: 0, from: 7, to: 8 },
            window: { c: 0, r: 5, w: 9, h: 7 },
          },
          alt: "Una parte del tabellone di Non t'arrabbiare. Una pedina blu è sul percorso e le cinque caselle normali davanti a lei sono cerchiate di arancione. Una pedina rosa si trova su una di esse, e un cerchio verde lime segna la stella subito più avanti.",
          caption:
            "La pedina blu raggiunge le caselle arancioni con un solo tiro, quindi il rosa è in pericolo. Con un 1 il rosa salirebbe sulla stella (cerchio lime), dove il blu non può toccarlo.",
        },
        {
          type: "h3",
          text: "3. Usa le caselle sicure come tappe",
        },
        {
          type: "p",
          text: "Stelle e caselle di partenza sono un rifugio gratuito. Se un tiro ti permette di far atterrare una pedina su una di esse, spesso è meglio di un passo più lungo che la lascia esposta. Fai attenzione subito dopo la casella di partenza di un avversario finché ha ancora pedine nella base: basta un 6 per farne uscire una proprio dietro di te.",
        },
        {
          type: "h3",
          text: "4. Cattura la pedina che è andata più lontano",
        },
        {
          type: "p",
          text: "Se puoi scegliere tra più catture, colpisci la pedina avversaria più vicina alla sua corsia finale. Rimandarla indietro costa al suo proprietario un giro intero e un nuovo 6 per uscire. Catturare una pedina appena uscita dalla base fa molto meno male.",
        },
        {
          type: "h3",
          text: "5. Distribuisci il rischio, poi affretta le ritardatarie",
        },
        {
          type: "p",
          text: "Le pedine nella tua corsia finale sono del tutto al sicuro, quindi non c'è fretta di finirle. Usa i tiri per le pedine che sono ancora sul percorso, soprattutto quelle con avversari alle spalle, e lascia aspettare quelle al sicuro finché non esce il numero esatto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 53 },
              { seat: 0, p: 45 },
            ],
            route: { seat: 0, from: 53, to: 56 },
            window: { c: 3, r: 6, w: 9, h: 9 },
          },
          alt: "La parte bassa del tabellone di Non t'arrabbiare. Una pedina rosa è a due caselle di distanza dall'inizio della corsia finale rosa, con puntini verde lime e un cerchio che segnano gli ultimi tre passi verso il centro.",
          caption:
            "Questa pedina ha bisogno esattamente di un 3 per arrivare a casa. Qualsiasi altro tiro è meglio usarlo per una pedina ancora sul percorso.",
        },
      ],
    },
    {
      heading: "Le varianti più comuni",
      blocks: [
        {
          type: "p",
          text: "Non t'arrabbiare (il Ludo) discende dall'antico gioco indiano Pachisi ed è arrivato in Inghilterra come Ludo dagli anni Novanta dell'Ottocento, quindi le regole di casa cambiano parecchio. Se giochi a casa, mettetevi d'accordo su questi punti prima di cominciare:",
        },
        {
          type: "ul",
          items: [
            "**Tiri bonus** per aver catturato una pedina o averne portata una a casa.",
            "**Blocchi**: due pedine dello stesso colore su una casella non si possono superare né catturare.",
            "**Uscire** con un 1 o con un 6, oppure entrare con un 6 e avanzare subito di qualche casella.",
            "**Continuare a giocare** dopo il primo vincitore per decidere secondo e terzo posto.",
          ],
        },
        {
          type: "p",
          text: "Nessuna di queste regole è usata su GameLake, che resta sulle regole semplici descritte qui sopra.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si fa uscire una pedina a Non t'arrabbiare?",
      "Devi tirare un 6. La pedina passa dalla base alla tua casella di partenza e, poiché hai tirato un 6, hai diritto a un altro tiro.",
    ],
    [
      "Cosa succede se tiri tre 6 di fila?",
      "Il turno finisce subito e il terzo 6 non si gioca. Le mosse fatte con i primi due 6 restano valide.",
    ],
    [
      "Si può essere catturati su una stella?",
      "No. Le stelle e le quattro caselle di partenza colorate sono sicure: le pedine che ci stanno sopra non possono essere rimandate indietro, e pedine di colori diversi possono condividerle.",
    ],
    [
      "Serve il tiro esatto per arrivare a casa?",
      "Sì. Una pedina entra al centro solo con il numero esatto. Se il tiro è troppo alto, muovi un'altra pedina, oppure passi se nessuna può muoversi.",
    ],
    [
      "Si ha un turno extra per aver catturato una pedina?",
      "In alcune regole di casa sì, ma non su GameLake. Qui solo il 6 ti dà un altro tiro.",
    ],
    [
      "In quanti si può giocare a Non t'arrabbiare?",
      "Da due a quattro. Su GameLake puoi giocare contro uno, due o tre bot, oppure passare un solo dispositivo tra due, tre o quattro amici.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-connect-4",
    "how-to-win-at-reversi",
    "how-to-play-dominoes",
  ],
};

export default article;
