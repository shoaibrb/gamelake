import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-memory-card-game",
  slug: "regole-memory",
  game: "memory",
  title: "Come si gioca a Memory: regole del gioco delle coppie",
  seoTitle: "Regole di Memory: come si gioca alle coppie | GameLake",
  description: "Le regole di Memory spiegate semplice: come disporre le carte, girarne due alla volta, tenere le coppie, giocare da solo o in compagnia e come vincere.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a Memory, **disponi tutte le carte coperte** in una griglia. Al tuo turno **gira due carte**. Se sono **uguali, tieni la coppia e rigiochi**; se sono diverse, rigirale coperte e tocca al giocatore dopo di te. **Ricorda dove si trovava ogni immagine.** Quando sono state trovate tutte le coppie, **vince chi ne ha di più**; se giochi da solo, cerca di finire nel minor numero di turni possibile.",
  sections: [
    {
      heading: "Cosa serve",
      blocks: [
        {
          type: "p",
          text: "Un mazzo di carte illustrate a coppie (oppure un mazzo di carte da gioco, abbinando per valore e colore) e un tavolo piano. I bambini piccoli si trovano bene con **da 6 a 10 coppie**; gli adulti possono sfidarsi con 18 coppie o più. Il gioco si chiama anche **Gioco delle coppie** o Concentrazione. Se [giochi a Memory online](/it/giochi/memory/), le carte vengono mescolate e disposte per te.",
        },
      ],
    },
    {
      heading: "Le regole",
      blocks: [
        {
          type: "ol",
          items: [
            "Mescola le carte e disponile **coperte** in file.",
            "Comincia il giocatore più piccolo (una regola di casa molto diffusa).",
            "Gira **due carte qualsiasi**, una dopo l'altra, in modo che tutti le vedano.",
            "**Sono uguali?** Prendi la coppia e **gira altre due carte**.",
            "**Sono diverse?** Rigirale entrambe coperte, negli stessi posti. Il tuo turno finisce.",
            "Si gioca finché non vengono trovate tutte le coppie. **Vince chi ha più coppie.**",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "memory", cells: [["?", "17", "?", "-"], ["0", "?", "?", "-"], ["?", "?", "17", "?"]], ring: ["0,1", "2,2"] },
          alt: "Una tavola di Memory con 12 posti. Due carte con il gufo sono scoperte e cerchiate di verde lime come coppia, una carta con la coccinella è scoperta, due posti sono vuoti perché una coppia è già stata presa, e le altre carte sono coperte.",
          caption: "Due gufi: coppia trovata! Prendila e gira altre due carte. La gemella della coccinella si nasconde ancora.",
        },
      ],
    },
    {
      heading: "Giocare da soli",
      blocks: [
        {
          type: "p",
          text: "Memory in solitaria è un ottimo allenamento per la mente. Conta i tuoi **turni** (due carte ciascuno) e prova a battere il tuo record. Con 12 coppie, finire in meno di 20 turni è un ottimo risultato. Meno turni delle coppie è impossibile, e ci riesci solo con una gran fortuna.",
        },
      ],
    },
    {
      heading: "Varianti facili",
      blocks: [
        {
          type: "ul",
          items: [
            "**Per i più piccoli:** gioca con 6 coppie, fai qualche giro di prova a carte scoperte, oppure lascia una carta visibile un attimo in più.",
            "**Per gli adulti:** usa 18 coppie o più, oppure abbina le carte da gioco solo per valore.",
            "**A squadre:** due squadre si alternano; chiunque nella squadra può aiutare a ricordare.",
            "**Sfida del giorno:** su GameLake la tavola Ogni giorno è uguale per tutti, così puoi confrontare i turni con gli amici.",
          ],
        },
        {
          type: "tip",
          text: "In [Memory di GameLake](/it/giochi/memory/) puoi scegliere da 6 a 18 coppie, giocare in solitaria per le stelle, sfidare Hops o giocare online con gli amici. Vuoi migliorare? Leggi i nostri [trucchi per il gioco Memory](/it/guide/trucchi-gioco-memory/).",
        },
      ],
    },
  ],
  faq: [
    ["Come si gioca a Memory?", "Disponi tutte le carte coperte. A turno, girate due carte. Se sono uguali le tieni e rigiochi; se sono diverse, le rigiri coperte. Quando sono state trovate tutte le coppie, vince chi ne ha di più."],
    ["Se trovo una coppia a Memory gioco ancora?", "Sì, nella maggior parte delle regole una coppia ti dà diritto a un altro turno. Ecco perché conviene memorizzare bene le carte fin dall'inizio."],
    ["Quante carte servono per Memory?", "Qualsiasi numero pari, a coppie uguali. Da 12 a 24 carte (da 6 a 12 coppie) vanno bene per i bambini piccoli; 36 carte (18 coppie) sono una bella sfida per gli adulti."],
    ["Come si chiama anche il gioco Memory?", "Gioco delle coppie, Concentrazione, Pairs, Pexeso e Shinkei-suijaku (in Giappone). Le regole sono le stesse."],
    ["Si può giocare a Memory con un mazzo di carte normale?", "Sì. Abbina le carte dello stesso valore e colore (due 7 rossi, due donne nere). Un mazzo intero fa 26 coppie, quindi usane solo una parte per una partita più breve."],
  ],
  related: ["memory-game-tips", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
