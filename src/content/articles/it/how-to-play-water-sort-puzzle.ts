import type { TranslatedArticle } from "../types";

/*
 * Il livello della guida e' stato verificato con il motore di gioco: ogni travaso e' valido,
 * la tavola finisce ordinata e non esiste una soluzione piu' corta di 7 travasi.
 * Colori: 0 cuore rosso, 1 stella gialla, 2 goccia blu.
 */
const steps: { jars: number[][]; pour?: [number, number]; good?: number[] }[] =
  [
    { jars: [[0, 2, 2, 1], [0, 1, 0, 0], [2, 1, 1, 2], [], []], pour: [0, 3] },
    { jars: [[0, 2, 2], [0, 1, 0, 0], [2, 1, 1, 2], [1], []], pour: [2, 0] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2, 1, 1], [1], []], pour: [2, 3] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2], [1, 1, 1], []], pour: [0, 2] },
    { jars: [[0], [0, 1, 0, 0], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 0] },
    { jars: [[0, 0, 0], [0, 1], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 3] },
    { jars: [[0, 0, 0], [0], [2, 2, 2, 2], [1, 1, 1, 1], []], pour: [1, 0] },
    {
      jars: [[0, 0, 0, 0], [], [2, 2, 2, 2], [1, 1, 1, 1], []],
      good: [0, 2, 3],
    },
  ];
const step = (i: number) => ({
  kind: "watersort" as const,
  ...steps[i],
});

const article: TranslatedArticle = {
  source: "how-to-play-water-sort-puzzle",
  slug: "come-si-gioca-a-water-sort",
  game: "watersort",
  title: "Come si gioca a Water Sort: regole e primi livelli",
  seoTitle: "Come si gioca a Water Sort: regole | GameLake",
  description:
    "Impara Water Sort in cinque minuti: le regole dei travasi, quanta acqua si sposta e la soluzione passo passo di un piccolo livello, verificata dal solver.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "In Water Sort travasi acqua colorata da una provetta all'altra finche **ogni provetta contiene un solo colore**. Tocca una provetta, poi un'altra per travasare: l'acqua puo andare solo **sullo stesso colore o in una provetta vuota** e ogni provetta contiene 4 strati. Tutti gli strati uguali in cima si travasano insieme, finche c'e spazio.",
  sections: [
    {
      heading: "Le regole",
      blocks: [
        {
          type: "ul",
          items: [
            "**Obiettivo:** ordina l'acqua in modo che ogni provetta sia piena di un solo colore (o vuota). Una provetta completata riceve un tappo a forma di ninfea.",
            "**Travaso:** tocca la provetta da cui versare, poi quella in cui versare.",
            "**Colori uguali:** l'acqua si posa solo sullo **stesso colore** oppure in una **provetta vuota**. Una provetta piena non accetta niente.",
            "**Capacita:** ogni provetta contiene **4 strati**.",
            "**Ordine:** si puo spostare solo il colore in cima. Gli strati sotto aspettano che tutto quello che sta sopra sia andato via.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[3, 1], [2, 3, 0], [0, 0, 0, 0], []],
            good: [3],
            bad: [1, 2],
          },
          alt: "Quattro provette. La prima ha verde con giallo in cima. La seconda ha blu, verde e rosso in cima. La terza e piena di rosso. La quarta e vuota ed e cerchiata di verde lime; la seconda e la terza sono cerchiate di arancione.",
          caption:
            "Dove puo andare il giallo? Nella provetta vuota (lime). Non sul rosso e non nella provetta piena (arancione).",
        },
        {
          type: "p",
          text: "Ogni colore ha il suo simbolo su ogni strato (un cuore per il rosso, una stella per il giallo, una goccia per il blu e cosi via), quindi puoi giocare anche guardando le forme se fai fatica a distinguere i colori.",
        },
      ],
    },
    {
      heading: "Quanta acqua si sposta",
      blocks: [
        {
          type: "p",
          text: "Un travaso sposta **tutti gli strati del colore in cima che stanno insieme**, purche ci sia posto. Se la provetta di arrivo ha meno spazio, si sposta solo quello che ci sta e il resto rimane dov'era.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[2, 1, 1, 1], [0, 0, 1], []],
            pour: [0, 1],
          },
          alt: "La prima provetta contiene blu con tre strati di giallo in cima. La seconda contiene due rossi e un giallo, con un solo spazio libero. Una freccia mostra il travaso dalla prima alla seconda provetta.",
          caption:
            "Tre gialli in cima, ma un solo spazio: si travasa un giallo e due restano indietro.",
        },
        {
          type: "p",
          text: "Un travaso parziale come questo e permesso, ma divide il giallo in due provette e di solito ti costa altri travasi piu avanti. Conviene contare lo spazio libero prima di toccare.",
        },
      ],
    },
    {
      heading: "Passo passo: un riscaldamento con tre colori",
      blocks: [
        {
          type: "p",
          text: "Ecco un piccolo livello risolto un travaso alla volta, con rosso, giallo e blu e due provette vuote. Numera le provette da 1 a 5, da sinistra. E piu piccolo di qualsiasi livello vero di GameLake, ma ogni idea che contiene vale anche per gli altri. L'abbiamo verificato con il solver del gioco: non si puo ordinare in meno di 7 travasi.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: step(0),
              alt: "Inizio. Provetta 1: rosso, blu, blu, giallo in cima. Provetta 2: rosso, giallo, rosso, rosso. Provetta 3: blu, giallo, giallo, blu. Le provette 4 e 5 sono vuote. Freccia dalla provetta 1 alla 4.",
              caption:
                "1. Per ora non c'e nessun colore uguale, quindi parcheggia il giallo della provetta 1 in una provetta vuota. Cosi scopri due blu.",
            },
            {
              diagram: step(1),
              alt: "La provetta 1 ora ha il blu in cima, la provetta 4 contiene un giallo. Freccia dalla provetta 3 alla 1.",
              caption:
                "2. Versa il blu in cima alla provetta 3 sui blu della provetta 1. Cosi scopri i gialli della provetta 3.",
            },
            {
              diagram: step(2),
              alt: "La provetta 3 ora ha due gialli in cima. Freccia dalla provetta 3 alla 4.",
              caption:
                "3. I due gialli si travasano insieme sul giallo della provetta 4.",
            },
            {
              diagram: step(3),
              alt: "La provetta 3 contiene un solo blu, la provetta 1 ha tre blu sopra un rosso. Freccia dalla provetta 1 alla 3.",
              caption:
                "4. Tutti e tre i blu vanno sul blu della provetta 3. La provetta blu e completa.",
            },
            {
              diagram: step(4),
              alt: "La provetta 1 contiene un rosso, la provetta 3 e piena di blu con il tappo. Freccia dalla provetta 2 alla 1.",
              caption:
                "5. I due rossi in cima alla provetta 2 si uniscono al rosso rimasto nella provetta 1.",
            },
            {
              diagram: step(5),
              alt: "La provetta 2 ora ha il giallo in cima. Freccia dalla provetta 2 alla 4.",
              caption: "6. Il giallo completa la provetta 4.",
            },
            {
              diagram: step(6),
              alt: "La provetta 2 contiene un solo rosso. Freccia dalla provetta 2 alla 1.",
              caption: "7. L'ultimo rosso completa la provetta 1.",
            },
            {
              diagram: step(7),
              alt: "Ordinato: la provetta 1 e piena di rosso, la 3 di blu, la 4 di giallo, ognuna con il tappo, e le provette 2 e 5 sono vuote.",
              caption:
                "Ordinato in 7 travasi, e la seconda provetta vuota non e mai servita.",
            },
          ],
        },
        {
          type: "p",
          text: "Tre abitudini hanno fatto tutto il lavoro: l'unico travaso in una provetta vuota era quello che **scopriva qualcosa di utile** (i blu), ogni altro travaso andava **su un colore uguale** e ogni provetta e stata **completata appena possibile**. Tenere vuota la provetta 5 per tutto il tempo ha garantito sempre una via d'uscita.",
        },
      ],
    },
    {
      heading: "Quattro errori da principianti",
      blocks: [
        {
          type: "ol",
          items: [
            "**Riempire subito entrambe le provette vuote.** Senza provette vuote, un colore sepolto puo muoversi solo su una cima uguale, e spesso non ce n'e una. Cerca di tenere una provetta vuota il piu a lungo possibile.",
            "**Travasare senza guardare sotto.** Prima di ogni travaso controlla cosa scopre. Se quel colore non ha dove andare, il travaso rischia di spostare il problema in un'altra provetta.",
            "**Spezzare un colore.** I travasi parziali e il versare lo stesso colore in due provette diverse lo disperdono. Rimetterlo insieme costa travasi, e i travasi costano stelle.",
            "**Esplorare con Annulla.** Gli Annulla sono limitati, quindi pensa uno o due travasi in avanti invece di provare a caso. Se un livello si e messo male, **Ricomincia** lo rimette com'era e ti ridà gli Annulla.",
          ],
        },
      ],
    },
    {
      heading: "I tuoi primi livelli su GameLake",
      blocks: [
        {
          type: "p",
          text: "Ogni livello viene generato a caso e poi controllato da un solver, quindi c'e sempre un modo per ordinarlo. Ognuno parte con **due provette vuote** e il numero di colori cresce man mano che avanzi:",
        },
        {
          type: "table",
          head: ["Modalita", "Colori", "Annulla per livello", "+ Provetta"],
          rows: [
            ["Facile", "4 (livelli 1–3), poi 5", "5", "Una volta per livello"],
            ["Medio", "7 (livelli 1–5), poi 8", "3", "Una volta per livello"],
            ["Difficile", "10, fino a 12", "1", "No"],
            ["Ogni giorno", "9", "2", "No"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Par** e il numero di travasi della soluzione migliore di Hops. Raggiungilo per tre stelle; qualche travaso in piu vale comunque due stelle.",
            "**Annulla** riprende indietro un travaso, **+ Provetta** aggiunge una provetta vuota in piu e **Ricomincia** ti ridà il livello e i tuoi Annulla.",
            "**Insegnami** calcola una soluzione vincente dalla situazione in cui ti trovi e ti spiega il prossimo travaso, per esempio: «Usa la provetta vuota per liberare il blu sotto: versaci dentro il giallo.» Se non resta nessuna soluzione vincente, te lo dice.",
            "La sfida **Ogni giorno** e lo stesso puzzle per tutti i giocatori, quindi puoi confrontare i travasi con gli amici.",
          ],
        },
        {
          type: "p",
          text: "Vuoi andare oltre? [Trucchi per Water Sort](/it/guide/trucchi-water-sort-puzzle/) spiega come proteggere le provette vuote, pianificare qualche travaso in anticipo e uscire dai momenti difficili.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca a Water Sort?",
      "Tocca una provetta, poi un'altra, per travasare. L'acqua va solo sullo stesso colore o in una provetta vuota e ogni provetta contiene 4 strati. Per vincere, metti ogni colore nella sua provetta.",
    ],
    [
      "Si puo versare l'acqua su un colore diverso?",
      "No. Si puo versare solo sullo stesso colore in cima oppure in una provetta vuota.",
    ],
    [
      "Cosa succede se nella provetta non c'e abbastanza spazio?",
      "Si versano solo gli strati che ci stanno; gli altri restano nella prima provetta.",
    ],
    [
      "Quante provette vuote ho a disposizione?",
      "Ogni livello di GameLake parte con due provette vuote. In Facile e Medio puoi aggiungerne una in piu per livello con + Provetta.",
    ],
    [
      "Ogni livello si puo risolvere?",
      "Si. Ogni livello viene controllato da un solver prima che tu giochi e il par deriva dalla soluzione migliore del solver.",
    ],
  ],
  related: [
    "water-sort-puzzle-tips",
    "how-to-play-block-puzzle",
    "how-to-solve-nonograms",
  ],
};

export default article;
