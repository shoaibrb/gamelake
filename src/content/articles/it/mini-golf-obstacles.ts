import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-obstacles",
  slug: "ostacoli-minigolf",
  game: "minigolf",
  title: "Ostacoli del minigolf: tutti i tipi e come superarli",
  seoTitle: "Ostacoli del minigolf e come superarli | GameLake",
  description:
    "Gli ostacoli del minigolf e come superarli: pendenze, respingenti, mulini, barre rotanti, carrelli, sabbia, ghiaia, acqua, burroni, ponti e trampolini.",
  published: "2026-11-14",
  updated: "2026-11-14",
  answer:
    "Gli ostacoli del minigolf si dividono in poche famiglie: **pendenze e rampe** che accelerano o frenano la pallina, **respingenti e muri** che la fanno rimbalzare, **cose che girano** come mulini e barre rotanti, **cose che si muovono** come tronchi e carrelli, **terreno lento** come sabbia e ghiaia, e **pericoli** come acqua e burroni, che costano un colpo. Ognuno ha una risposta semplice: prima osservalo, poi scegli la forza.",
  sections: [
    {
      heading: "1. Pendenze, colline e rampe",
      blocks: [
        {
          type: "p",
          text: "La pendenza è l'ostacolo più comune e il più facile da sbagliare. In salita la pallina perde velocità, in discesa ne guadagna, e non si ferma mai su un pendio: un tiro che si ferma a metà salita torna giù fino in fondo. Una conca che scende verso la buca fa il contrario e tira tutto verso di essa.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 1, shots: [{ angle: 90.125, power: 94.9 }] },
          alt: "Buca 1 della Picco Gelato, Prime tracce, vista dall'alto: una lunga pista innevata che scende dalla partenza alla buca, con un acceleratore subito dopo la partenza. Una linea tratteggiata verde lime passa sull'acceleratore, scende lungo la pista e si ferma accanto alla buca.",
          caption: "Prime tracce sulla Picco Gelato: la pista scende verso la buca, quindi un tiro che sembra troppo debole prende velocità strada facendo.",
        },
        {
          type: "tip",
          text: "In salita tira più forte di quanto ti sembri giusto, in discesa più piano. Se una rampa sale su un terreno più alto, assicurati che la pallina arrivi in cima: se si ferma sulla rampa, torna ai tuoi piedi.",
        },
      ],
    },
    {
      heading: "2. Respingenti, paletti e muri",
      blocks: [
        {
          type: "p",
          text: "Muri e sponde rimandano la pallina più o meno con lo stesso angolo con cui arriva, come uno specchio, e per questo servono per i tiri di sponda nelle curve. I respingenti sono diversi: rilanciano la pallina più veloce di come è arrivata, quindi anche un tiro leggero vicino a uno di loro può schizzare dall'altra parte.",
        },
        {
          type: "ul",
          items: [
            "**Sponde:** mira al punto che riflette la pallina verso la buca e aggiungi un po' di forza per ogni rimbalzo.",
            "**Respingenti:** stai alla larga se non vuoi la spinta, e non tirare mai forte dritto contro uno di loro.",
            "**Muri che attraversano il campo:** trova il varco e passa di lì; uno zig-zag di muri di solito sono due o tre tiri facili, non uno difficile.",
          ],
        },
      ],
    },
    {
      heading: "3. Mulini e barre rotanti",
      blocks: [
        {
          type: "p",
          text: "Gli ostacoli che girano chiudono il passaggio per una parte del tempo. Le pale di un mulino chiudono ogni tanto il tunnel; le braccia di una barra rotante spazzano un cerchio e colpiscono la pallina, più forte sulle punte che vicino al centro.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "neon", hole: 8 },
          alt: "Buca 8 di Città Neon, Tornello, vista dall'alto: due muri attraversano il campo, ognuno con una porta al centro dove gira una barra, e respingenti ai lati. La buca è oltre il secondo muro.",
          caption: "Tornello in Città Neon: in ogni porta gira una barra. Guardala fare un giro, poi tira in modo che la pallina arrivi alla porta subito dopo il passaggio di un braccio.",
        },
        {
          type: "p",
          text: "Guarda l'ostacolo fare un giro intero prima di tirare. La pallina ci mette un attimo ad arrivare, quindi falla partire un po' prima che si apra il varco. Se c'è un modo per girarci intorno, come il prato libero accanto a una barra rotante, spesso è la scelta più sicura.",
        },
      ],
    },
    {
      heading: "4. Ostacoli in movimento",
      blocks: [
        {
          type: "p",
          text: "Tronchi che scorrono, carrelli della miniera, cespugli rotolanti e massi che rotolano attraversano il campo su un percorso fisso e a ritmo fisso. Non costano colpi, ma se ti colpiscono spostano la pallina dalla sua linea, a volte molto lontano.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, tick: 191, shots: [{ angle: 342, power: 95, tone: "bad", tick: 0 }] },
          alt: "Buca 4 degli Altopiani del Canyon, Incrocio dei carrelli, vista dall'alto: un molo di carico dal lato della partenza con un varco nel cordolo, e due carrelli da miniera che vanno avanti e indietro sui binari al livello di sotto. Una linea tratteggiata arancione cade dal molo, incontra un carrello sul binario e rimbalza indietro.",
          caption: "Tempo sbagliato: il carrello arriva insieme alla pallina. Guarda passare entrambi una volta, poi tira nel varco.",
        },
        {
          type: "p",
          text: "Il trucco è lo stesso del mulino, solo di lato: guarda dove sarà l'ostacolo quando arriva la tua pallina, non dove si trova adesso. Se due ostacoli passano a velocità diverse, regolati su quello più lontano e lascia passare prima quello vicino.",
        },
      ],
    },
    {
      heading: "5. Sabbia, ghiaia e altri terreni lenti",
      blocks: [
        {
          type: "p",
          text: "La sabbia ferma la pallina in fretta e la ghiaia la rallenta parecchio. Entrambe possono trasformare un buon tiro in uno corto: aggirale, oppure tira abbastanza forte da attraversarle. Non provare mai a fermare la pallina subito prima di un bunker: se va un po' lunga, resta nella sabbia e il tiro dopo richiede molta forza.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 2 },
          alt: "Buca 2 degli Altopiani del Canyon, Tornanti, vista dall'alto: tre lunghi livelli che scendono a gradini, con varchi nei cordoli alle estremità alterne, e una striscia di ghiaia marrone sul livello più basso verso la buca.",
          caption: "Tornanti: la ghiaia del livello più basso è proprio sulla linea per la buca. Girale intorno, o tira abbastanza forte da attraversarla dritta.",
        },
      ],
    },
    {
      heading: "6. Acqua, cadute e burroni",
      blocks: [
        {
          type: "p",
          text: "I pericoli sono gli unici ostacoli che costano un colpo. Nel [Minigolf](/it/giochi/minigolf/) di GameLake, una pallina finita in uno stagno o in un burrone torna dove avevi tirato, con un colpo in più. I burroni degli Altopiani del Canyon non hanno sponde, quindi una pallina che esce dalla linea semplicemente cade. Cadere su un livello più basso è diverso: non c'è penalità e continui a giocare da dove atterra la pallina, che può essere una scorciatoia o un lungo giro.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 1, power: 100 }] },
              alt: "Buca 3 degli Altopiani del Canyon, Archi gemelli, vista dall'alto: un burrone scuro in mezzo al campo con un ponte di assi sopra. Una linea tratteggiata verde lime va dritta dal tee sul ponte e si ferma sul prato dall'altra parte.",
              caption: "Dritto al centro del ponte: sicuro.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 5, power: 100, tone: "bad" }] },
              alt: "La stessa buca. Una linea tratteggiata arancione parte dal tee di qualche grado fuori, manca le assi e finisce nel burrone, dove un anello arancione segna la pallina.",
              caption: "Qualche grado fuori: la pallina manca le assi e cade.",
            },
          ],
        },
        {
          type: "tip",
          text: "Sui ponti stretti conta la mira, non la forza. Allinea bene il tiro con le assi prima di lasciare e, se la linea è rischiosa, due tiri sicuri intorno al pericolo valgono più di uno che finisce con una penalità.",
        },
      ],
    },
    {
      heading: "7. Trampolini",
      blocks: [
        {
          type: "p",
          text: "Un trampolino lancia in aria una pallina veloce, sopra vuoti, muri e terreno lento. Una pallina lenta ci passa sopra rotolando, quindi il trampolino è una prova di forza: troppo piano e la pallina atterra corta, magari su un livello più basso lontano dalla buca; troppo forte e può superare il punto di atterraggio.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 90 }] },
              alt: "Buca 6 degli Altopiani del Canyon, Salto della mesa, vista dall'alto: un canyon taglia l'altopiano in due, con uno stretto ponte di assi in fondo, e un acceleratore e un trampolino sul bordo dal lato della partenza. Una linea verde lime passa sull'acceleratore e sul trampolino, sorvola il canyon a lunghi tratti e atterra dall'altra parte.",
              caption: "Piena potenza sull'acceleratore e sul trampolino: la pallina sorvola il canyon e atterra dall'altra parte.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 76, tone: "bad" }] },
              alt: "La stessa buca. Una linea arancione prende il trampolino troppo piano, salta corto e cade nel canyon, segnata da un anello arancione.",
              caption: "Troppo piano: la pallina cade nel canyon e rigiochi dalla partenza con un colpo in più.",
            },
          ],
        },
        {
          type: "p",
          text: "Gli acceleratori davanti a un trampolino servono ad aiutarti: passaci sopra dritto verso la rampa. Se non sei sicuro di avere abbastanza forza, c'è sempre lo stretto ponte sul canyon.",
        },
      ],
    },
    {
      heading: "Provali tutti sugli Altopiani del Canyon",
      blocks: [
        {
          type: "p",
          text: "Tutti gli ostacoli di questa guida sono nel [Minigolf](/it/giochi/minigolf/) di GameLake, gratis nel browser. Scegli **Altopiani del Canyon** per 9 buche rompicapo su altopiani di roccia rossa a più livelli, con salti nel vuoto, trampolini, buche nel terreno, girandole, carrelli e respingenti; Città Neon per le barre rotanti, oppure il Lago delle Ninfee per mulini, tronchi cavi e stagni. Premi **Insegnami** e Hops prepara un tiro con la vera fisica e lo disegna sul percorso.",
        },
        {
          type: "p",
          text: "Sei alle prime armi? Comincia dalle [regole del minigolf](/it/guide/regole-minigolf/), poi migliora con i nostri [consigli di minigolf](/it/guide/consigli-minigolf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si chiamano gli ostacoli del minigolf?",
      "I più comuni sono pendenze o collinette, rampe, respingenti, muri, mulini, barre rotanti, tunnel, ponti, ostacoli mobili come tronchi che scorrono, bunker di sabbia e ostacoli d'acqua. I percorsi più grandi aggiungono trampolini e burroni.",
    ],
    [
      "Qual è l'ostacolo più difficile del minigolf?",
      "Di solito un pericolo che costa un colpo, come l'acqua o una caduta senza sponde, su una linea stretta. Gli ostacoli a tempo come i mulini sembrano difficili all'inizio, ma diventano facili se guardi un giro prima di tirare.",
    ],
    [
      "Come si supera un mulino o una barra rotante nel minigolf?",
      "Guardalo fare un giro, poi tira in modo che la pallina arrivi proprio quando si apre il varco o subito dopo il passaggio di un braccio. La pallina ci mette un attimo ad arrivare, quindi parti un po' in anticipo.",
    ],
    [
      "Cosa succede se la pallina esce dal percorso?",
      "Nella maggior parte dei minigolf, una pallina in acqua o fuori dal percorso costa un colpo e si rigioca da dove si è tirato. Sugli Altopiani del Canyon di GameLake succede lo stesso in un burrone, ma cadere da un bordo su un livello più basso non costa nulla: continui da dove atterra la pallina.",
    ],
    [
      "Come si usa un trampolino nel minigolf?",
      "Tira deciso e dritto su per il trampolino: decolla solo una pallina veloce. Sfrutta l'acceleratore che c'è davanti e, se non hai abbastanza forza, prendi il ponte o la strada più lunga.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
