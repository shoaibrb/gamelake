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
          diagram: { kind: "lakegolf", course: "canyon", hole: 13, crop: [-2, 36], shots: [{ angle: 94, power: 88 }] },
          alt: "Buca 13 degli Altopiani del Canyon, La conca, vista dall'alto: un campo verde e largo con sponde di arenaria, frecce che mostrano il terreno che scende verso il centro, un pilastro di roccia rotondo a sinistra del centro e piccoli respingenti rossi intorno alla buca. Una linea tratteggiata verde lime parte dalla partenza in basso, passa su un acceleratore, va a sinistra della roccia e curva fino alla buca.",
          caption: "La conca degli Altopiani del Canyon: il campo scende verso la buca, basta che la pallina arrivi nell'avvallamento.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, crop: [12, 44] },
          alt: "Buca 6 degli Altopiani del Canyon, Ruota di carro, vista dall'alto: una ruota di legno a quattro raggi gira in mezzo al campo davanti alla buca, con una roccia per lato e quattro piccoli respingenti rossi.",
          caption: "Ruota di carro: quattro raggi girano davanti alla buca. Guarda un giro, poi tira in modo che la pallina arrivi alla ruota subito dopo il passaggio di un raggio.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 12, crop: [-2, 32], tick: 515, shots: [{ angle: 89, power: 86, tick: 0, tone: "bad" }] },
          alt: "Buca 12 degli Altopiani del Canyon, Carrello della miniera, vista dall'alto: due carrelli su binari attraversano il campo da un lato all'altro. Una linea tratteggiata arancione sale dritta dalla partenza e incontra il carrello in fondo proprio mentre attraversa la linea.",
          caption: "Tempo sbagliato: il secondo carrello arriva insieme alla pallina. Tirare un secondo prima o dopo la fa passare.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, crop: [-2, 30], shots: [{ angle: 86, power: 100 }] },
          alt: "Buca 8 degli Altopiani del Canyon, Fiume secco, vista dall'alto: due strisce di ghiaia marrone attraversano in diagonale il campo verde. Una linea tratteggiata verde lime parte dalla partenza, sale su un piccolo trampolino di legno e vola sopra la prima striscia di ghiaia, atterrando sul prato oltre.",
          caption: "Fiume secco: il trampolino vicino alla partenza fa volare un tiro a piena forza pulito sopra il primo letto di ghiaia.",
        },
      ],
    },
    {
      heading: "6. Acqua, cadute e burroni",
      blocks: [
        {
          type: "p",
          text: "I pericoli sono gli unici ostacoli che costano un colpo. Nel [Minigolf](/it/giochi/minigolf/) di GameLake, una pallina finita in uno stagno o in un burrone torna dove avevi tirato, con un colpo in più. I burroni degli Altopiani del Canyon non hanno sponde, quindi una pallina che esce dalla linea semplicemente cade.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 90, power: 100 }] },
              alt: "Buca 3 degli Altopiani del Canyon, Ponte di corda, vista dall'alto: un burrone scuro attraversa il campo con sopra un ponte di assi, un passaggio di prato all'estremità destra e un trampolino prima. Una linea tratteggiata verde lime sale dritta sul ponte e si ferma sul prato dall'altra parte.",
              caption: "Dritto in mezzo al ponte: al sicuro.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 84, power: 100, tone: "bad" }] },
              alt: "La stessa buca. Una linea tratteggiata arancione parte dallo stesso punto un po' verso destra, manca il lato del ponte e finisce nel burrone, dove un anello arancione segna la pallina.",
              caption: "Qualche grado di troppo: la pallina manca le assi e cade.",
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
          text: "Un trampolino lancia in aria una pallina veloce, sopra cadute, muri e terreno lento. Una pallina lenta ci passa sopra rotolando, quindi il trampolino è una prova di forza: troppo piano e la pallina atterra corta, magari proprio nel burrone che volevi saltare; troppo forte e può superare il punto di atterraggio.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 77, power: 92 }] },
              alt: "Buca 16 degli Altopiani del Canyon, Due ponti, vista dall'alto: due burroni scuri attraversano il campo, ognuno con un ponte di assi, e vicino alla partenza c'è un trampolino con un acceleratore davanti. Una linea tratteggiata verde lime passa sull'acceleratore, sale sul trampolino, vola sopra il primo burrone e continua a rotolare sul secondo ponte.",
              caption: "Deciso sull'acceleratore e su per il trampolino: la pallina supera il primo burrone e prosegue sul secondo ponte.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 73, power: 60, tone: "bad" }] },
              alt: "La stessa buca. Una linea tratteggiata arancione prende il trampolino troppo lenta e finisce nel primo burrone, segnata da un anello arancione.",
              caption: "Troppo piano: la pallina decolla, ma atterra nel burrone.",
            },
          ],
        },
        {
          type: "p",
          text: "Gli acceleratori davanti a un trampolino servono ad aiutarti: passaci sopra dritto verso la rampa. Se non sei sicuro di avere abbastanza forza, il ponte è sempre lì.",
        },
      ],
    },
    {
      heading: "Provali tutti sugli Altopiani del Canyon",
      blocks: [
        {
          type: "p",
          text: "Tutti gli ostacoli di questa guida sono nel [Minigolf](/it/giochi/minigolf/) di GameLake, gratis nel browser. Scegli **Altopiani del Canyon** sotto il gioco per 18 grandi buche su altopiani di roccia rossa con trampolini, burroni, ponti di corda, carrelli e massi, oppure il Lago delle Ninfee per mulini, tronchi cavi e stagni. Premi **Insegnami** e Hops prepara un tiro con la vera fisica e lo disegna sul percorso.",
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
      "Nella maggior parte dei minigolf, una pallina in acqua o fuori dal percorso costa un colpo e si rigioca da dove si è tirato. Sugli Altopiani del Canyon di GameLake succede lo stesso quando la pallina cade in un burrone.",
    ],
    [
      "Come si usa un trampolino nel minigolf?",
      "Tira deciso e dritto su per il trampolino: decolla solo una pallina veloce. Sfrutta l'acceleratore che c'è davanti e, se non hai abbastanza forza, prendi il ponte o la strada più lunga.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
