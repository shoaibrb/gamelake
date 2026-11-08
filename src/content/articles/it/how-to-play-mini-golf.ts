import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "regole-minigolf",
  game: "minigolf",
  title: "Come si gioca a minigolf: regole, par e punteggio",
  seoTitle: "Come si gioca a minigolf: regole, par, punteggio | GameLake",
  description:
    "Le regole del minigolf in parole semplici: come si tira, cos'è il par, come si segna il punteggio, penalità per acqua e fuori campo, birdie, bogey e buca in uno.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Nel minigolf tiri una pallina dalla partenza fino alla buca con meno colpi possibile. Ogni buca ha un **par**, cioè il numero di colpi che serve a un bravo giocatore (di solito 2 o 3). Conta ogni tiro, aggiungi **un colpo di penalità** se la pallina finisce in acqua o fuori dal percorso, e alla fine di tutte le buche **vince chi ha il totale più basso**.",
  sections: [
    {
      heading: "Le regole base",
      blocks: [
        {
          type: "p",
          text: "Il minigolf (chiamato anche golf in miniatura o crazy golf) è il golf in cui si fa solo il putt. Ogni buca è una corsia corta e recintata, con la partenza a un'estremità e la buca all'altra, e in mezzo degli ostacoli: rampe, paraurti, tunnel, acqua e il famoso mulino a vento.",
        },
        {
          type: "ol",
          items: [
            "Appoggia la pallina sulla partenza (il tappetino iniziale) e tirala verso la buca.",
            "Gioca la pallina da dove si ferma. Ogni tiro conta come un **colpo**, anche un tocco leggerissimo.",
            "Continua a tirare finché la pallina non cade nella buca. La buca è completata.",
            "Segna i colpi della buca, poi tutti passano a quella successiva.",
            "Dopo l'ultima buca (di solito 9 o 18), somma i colpi. Vince **il totale più basso**.",
          ],
        },
        {
          type: "p",
          text: "I percorsi veri aggiungono qualche regola della casa, che cambia da posto a posto. Le più comuni: aspetta che la pallina si fermi prima di tirare di nuovo, comincia chi è più lontano dalla buca, una pallina appoggiata a un bordo si può spostare di una lunghezza di mazza, e c'è un **massimo di colpi per buca** (spesso 6) così una buca difficile non blocca tutti.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 270, power: 72.5 }],
          },
          alt: "Una buca di minigolf vista dall'alto: una piattaforma verde circondata da un muretto di pietra, uno stretto pontile di legno che attraversa l'acqua aperta al centro, la partenza in basso e la buca con una bandierina verde lime in alto. Una linea tratteggiata va dritta dalla pallina sulla partenza, sopra il pontile, fino alla buca.",
          caption:
            "Buca 3 del percorso Facile di GameLake: partenza in basso, buca in alto, acqua aperta accanto al pontile. Un tiro dritto e di forza media va in buca: buca in uno.",
        },
      ],
    },
    {
      heading: "Cosa significa par nel minigolf?",
      blocks: [
        {
          type: "p",
          text: "Il **par** è il numero di colpi che un bravo giocatore dovrebbe impiegare per una buca. Nel minigolf di solito è 2 o 3, con qualche par 4 per le buche lunghe o complicate. Somma i par di tutte le buche e ottieni il par dell'intero percorso.",
        },
        {
          type: "p",
          text: 'Il punteggio si dice spesso rispetto al par: "pari" significa che l\'hai eguagliato, "+3" tre colpi sopra, "−2" due sotto. Nel golf ogni risultato su una singola buca ha anche un nome:',
        },
        {
          type: "table",
          head: ["Nome", "Colpi sulla buca", "Esempio su un par 3"],
          rows: [
            ["Buca in uno (ace)", "1", "1"],
            ["Eagle", "2 sotto il par", "1"],
            ["Birdie", "1 sotto il par", "2"],
            ["Par", "Esattamente il par", "3"],
            ["Bogey", "1 sopra il par", "4"],
            ["Doppio bogey", "2 sopra il par", "5"],
          ],
          caption:
            "Su un par 3, una buca in uno è anche un eagle; la maggior parte dei giocatori la chiama semplicemente buca in uno.",
        },
        {
          type: "p",
          text: "Su GameLake ogni par è stato stabilito da un risolutore che gioca la buca con la vera fisica del gioco: il par è il numero minimo di colpi usando tiri che funzionano ancora se la mira o la forza sono un po' sbagliate, non un tiro impossibile da una su mille.",
        },
      ],
    },
    {
      heading: "Come si segna il punteggio",
      blocks: [
        {
          type: "p",
          text: "Usa un cartellino con una riga per giocatore e una colonna per buca. Dopo ogni buca scrivi quanti colpi sono serviti, comprese le eventuali penalità. Alla fine somma ogni riga. Aiuta scrivere il par di ogni buca in alto, così tutti vedono come stanno andando.",
        },
        {
          type: "table",
          head: ["Buca", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Totale"],
          rows: [
            ["Par", "2", "2", "2", "2", "2", "2", "2", "3", "3", "20"],
            ["Ana", "2", "3", "1", "2", "2", "4", "2", "3", "3", "22"],
            ["Ben", "3", "2", "2", "2", "3", "2", "2", "4", "3", "23"],
          ],
          caption:
            "Un cartellino compilato. Ana vince con 22, due sopra il par, nonostante il 4 alla buca 6.",
        },
        {
          type: "p",
          text: "Nel gioco il cartellino si compila da solo sotto il percorso. Ogni casella diventa verde acqua per un punteggio sotto il par e oro per una buca in uno, e il totale rispetto al par è mostrato sopra il percorso mentre giochi.",
        },
      ],
    },
    {
      heading: "Penalità: acqua, fuori campo e limite di colpi",
      blocks: [
        {
          type: "p",
          text: "Se la pallina finisce in acqua o rimbalza fuori dal percorso, **aggiungi un colpo di penalità** e tiri di nuovo da dove avevi colpito (alcuni percorsi ti fanno invece rimettere la pallina vicino al punto in cui è uscita). Quindi un tuffo costa due colpi in tutto: il tiro e la penalità.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 247, power: 70, tone: "bad" }],
          },
          alt: "La stessa buca. Una linea tratteggiata arancione parte dalla partenza puntata troppo a sinistra, passa vicino al muretto e cade dal lato del pontile di legno nell'acqua, dove un cerchio arancione segna il tuffo.",
          caption:
            "Puntata un po' troppo a sinistra, la pallina rotola giù dal bordo del pontile. Sono il tiro più un colpo di penalità, e il prossimo tiro è di nuovo dalla partenza.",
        },
        {
          type: "ul",
          items: [
            "**Acqua o fuori dal percorso:** +1 colpo, tiri di nuovo da dove avevi colpito.",
            "**Limite di colpi:** la maggior parte dei percorsi ti ferma a un massimo per buca, spesso 6. Su GameLake il limite è 10: dopo, la pallina viene raccolta e segni 10 per la buca.",
            "**Ostacoli in movimento:** se la pala di un mulino o un tronco in movimento rimanda indietro la tua pallina, nessuna penalità. La giochi da dove si ferma.",
          ],
        },
      ],
    },
    {
      heading: "Come funziona la buca in uno",
      blocks: [
        {
          type: "p",
          text: "Una buca in uno (o ace) significa mandare la pallina in buca con il primo tiro. Nel minigolf è molto più frequente che nel golf vero, perché le buche sono corte e le sponde possono guidare la pallina. La velocità conta quanto la mira: una pallina che arriva alla buca troppo veloce ci salta sopra.",
        },
        {
          type: "p",
          text: "Alcuni percorsi regalano un premio per una buca in uno all'ultima buca. Su GameLake una buca in uno vale il punteggio migliore in assoluto, Hops lancia i fuochi d'artificio e sul cartellino compare una casella dorata.",
        },
      ],
    },
    {
      heading: "Il minigolf su GameLake",
      blocks: [
        {
          type: "p",
          text: "Il [Minigolf](/it/giochi/minigolf/) di GameLake mette le buche su ninfee, pontili di legno e sentieri di pietra sopra un lago. Si gioca con le stesse regole: vince chi fa meno colpi, l'acqua costa un colpo e ogni buca ha un par.",
        },
        {
          type: "ul",
          items: [
            "**Tiro:** trascina all'indietro da qualsiasi punto del percorso, come una fionda, e rilascia. La freccia mostra direzione e forza.",
            "**Facile, Medio e Difficile** sono percorsi da nove buche. Facile è recintato e mostra una linea tratteggiata per l'inizio di ogni tiro; Medio e Difficile aggiungono acqua aperta, tronchi, mulini a vento e pendenze.",
            "**Ogni giorno:** un nuovo percorso da nove buche ogni giorno, uguale per tutti, con tre buche facili, tre medie e tre difficili.",
            "**2–4 giocatori:** passatevi un solo telefono (Sullo stesso telefono). Ogni giocatore completa la buca a turno e il cartellino condiviso tiene i colpi di tutti.",
            "**Sfida un amico:** gioca le stesse nove buche di qualcuno online nello stesso momento. Vince chi fa meno colpi; completare più buche batte completarne meno.",
            "**Insegnami:** Hops disegna una buona linea e una buona forza per il tuo prossimo tiro e spiega perché funziona.",
          ],
        },
        {
          type: "p",
          text: "Vuoi abbassare il punteggio? Leggi i nostri [consigli per il minigolf](/it/guide/consigli-minigolf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quali sono le regole base del minigolf?",
      "Tira la pallina dalla partenza fino alla buca con meno colpi possibile, giocandola da dove si ferma. Ogni tiro conta come un colpo, acqua o fuori campo aggiungono un colpo di penalità e, dopo tutte le buche, vince il totale più basso.",
    ],
    [
      "Cos'è il par nel minigolf?",
      "Il par è il numero di colpi che un bravo giocatore dovrebbe impiegare per una buca, di solito 2 o 3 nel minigolf. Un colpo sotto il par è un birdie, uno sopra è un bogey.",
    ],
    [
      "C'è un numero massimo di colpi nel minigolf?",
      "La maggior parte dei percorsi ne fissa uno, spesso 6 colpi per buca, così le buche lente non bloccano il gruppo. Su GameLake il limite è 10, dopodiché la pallina viene raccolta.",
    ],
    [
      "Cosa succede se la pallina finisce in acqua nel minigolf?",
      "Aggiungi un colpo di penalità e tiri di nuovo dal punto da cui avevi colpito, quindi il tuffo costa due colpi in totale.",
    ],
    [
      "Qual è un buon punteggio nel minigolf?",
      "Chiudere al par o vicino al par del percorso è un ottimo giro. Per la maggior parte dei giocatori occasionali qualche colpo sopra il par è normale, e una sola buca in uno rende bello qualsiasi giro.",
    ],
    [
      "Quante buche ha un percorso di minigolf?",
      "La maggior parte dei percorsi ha 18 buche, quelli più piccoli 9. Ogni percorso di GameLake, compreso quello Ogni giorno, ha 9 buche.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
