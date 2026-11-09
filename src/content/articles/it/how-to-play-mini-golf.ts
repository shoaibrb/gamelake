import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "regole-minigolf",
  game: "minigolf",
  title: "Come si gioca a minigolf: regole, par e punteggio",
  seoTitle: "Come si gioca a minigolf: regole, par, punteggio | GameLake",
  description:
    "Le regole del minigolf in parole semplici: come si tira, cos'è il par, come si segna il punteggio, acqua, limite di colpi, birdie, bogey e buca in uno.",
  published: "2026-11-08",
  updated: "2026-11-09",
  answer:
    "Nel minigolf tiri una pallina dalla partenza fino alla buca con meno colpi possibile. Ogni buca ha un **par**, cioè il numero di colpi che serve a un bravo giocatore (di solito 2 o 3). Conta ogni tiro, aggiungi **un colpo di penalità** se la pallina finisce in acqua, e alla fine di tutte le buche **vince chi ha il totale più basso**.",
  sections: [
    {
      heading: "Le regole base",
      blocks: [
        {
          type: "p",
          text: "Il minigolf è il golf ridotto al solo putt. Ogni buca è una pista corta circondata da una sponda, con la partenza a un capo, la buca all'altro e degli ostacoli in mezzo: collinette, respingenti, ponti, sabbia, acqua e il famoso mulino a vento.",
        },
        {
          type: "ol",
          items: [
            "Metti la pallina sulla partenza (il tappetino di inizio) e tirala verso la buca.",
            "Gioca la pallina da dove si ferma. Ogni tiro conta come un **colpo**, anche un tocchetto.",
            "Continua a tirare finché la pallina non cade in buca. Buca finita.",
            "Segna i colpi di quella buca, poi tutti passano alla successiva.",
            "Dopo l'ultima buca (di solito la 9 o la 18), somma i colpi. **Vince il totale più basso**.",
          ],
        },
        {
          type: "p",
          text: "I percorsi veri aggiungono qualche regola della casa, che cambia da posto a posto. Le più comuni: aspetta che la pallina si fermi prima di tirare di nuovo, tira per primo chi è più lontano dalla buca, una pallina contro la sponda si può spostare di una testa di mazza, e c'è un **numero massimo di colpi per buca** (spesso 6) così una buca difficile non blocca tutti.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 3, shots: [{ angle: 90, power: 87 }] },
          alt: "La buca 3 del percorso Lago delle Ninfee vista dall'alto: due green rotondi con sponde color crema, uniti da uno stretto ponte di assi sull'acqua azzurra, con una cassa ? arancione sul ponte. La partenza è in basso e la buca con la bandierina rossa in alto. Una linea tratteggiata verde lime va dritta dalla pallina sulla partenza, attraversa il ponte ed entra in buca.",
          caption:
            "Buca 3, Ponte di assi: partenza in basso, buca in alto. Un tiro dritto con la forza giusta attraversa il ponte (e la cassa ?) per una buca in uno.",
        },
      ],
    },
    {
      heading: "Cosa significa par nel minigolf?",
      blocks: [
        {
          type: "p",
          text: "Il **par** è il numero di colpi che ci si aspetta da un bravo giocatore su una buca. Nel minigolf di solito è 2 o 3, con qualche par 4 per una buca lunga o difficile. Sommando i par di tutte le buche ottieni il par dell'intero percorso.",
        },
        {
          type: "p",
          text: "Il punteggio spesso si dà rispetto al par: «E» (even, pari) vuol dire che l'hai fatto giusto, «+3» tre colpi in più, «−2» due in meno. Il golf ha anche un nome per ogni risultato su una singola buca:",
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
            "Su un par 3, una buca in uno è anche un eagle; quasi tutti la chiamano semplicemente buca in uno.",
        },
        {
          type: "p",
          text: "Su GameLake ogni par l'ha fissato un programma che gioca la buca con la vera fisica del gioco: il par è il numero minimo di colpi usando tiri che funzionano anche se mira o forza sbagliano un po', non un colpo fortunato su mille. Le prime 9 buche del Lago delle Ninfee fanno par 19, tutte e 18 par 42.",
        },
      ],
    },
    {
      heading: "Come si segna il punteggio",
      blocks: [
        {
          type: "p",
          text: "Usa uno score con una riga per giocatore e una colonna per buca. Dopo ogni buca, scrivi quanti colpi ti è costata, penalità comprese. Alla fine somma ogni riga. Aiuta scrivere in alto il par di ogni buca, così tutti vedono come stanno andando.",
        },
        {
          type: "table",
          head: ["Buca", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Totale"],
          rows: [
            ["Par", "2", "2", "2", "3", "2", "2", "2", "2", "2", "19"],
            ["Ana", "2", "3", "1", "3", "2", "2", "2", "2", "3", "20"],
            ["Ben", "3", "2", "2", "4", "1", "3", "2", "2", "2", "21"],
          ],
          caption:
            "Uno score compilato per le prime 9 buche del Lago delle Ninfee. Vince Ana con 20, uno sopra il par, anche se Ben ha fatto buca in uno alla 5.",
        },
        {
          type: "p",
          text: "Nel gioco non ti serve la matita: la barra sopra il percorso mostra la buca, il suo par, i tuoi colpi e il tuo totale rispetto al par. A fine giro prendi fino a tre stelle: tre se chiudi al par o sotto.",
        },
      ],
    },
    {
      heading: "Penalità: acqua e limite di colpi",
      blocks: [
        {
          type: "p",
          text: "Se la pallina finisce in acqua, **aggiungi un colpo di penalità** e rigiochi da dove avevi tirato (alcuni percorsi ti fanno rimettere la pallina vicino a dove è caduta). Quindi un tuffo costa due colpi in tutto: il tiro e la penalità.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 9,
            shots: [
              { angle: 87, power: 88 },
              { angle: 84, power: 80, tone: "bad" },
            ],
          },
          alt: "La buca 9 del Lago delle Ninfee vista dall'alto: un green largo con tre stagni rotondi e una cassa ? a sinistra. Dalla partenza escono due linee tratteggiate. Quella verde lime passa tra gli stagni fino alla buca in alto. Quella arancione parte un po' più a destra e finisce nello stagno di mezzo, segnato da un anello arancione.",
          caption:
            "Buca 9, Stagno delle ninfee. Il tiro verde passa tra gli stagni e cade in buca. Mirato un filo più a destra, quello arancione finisce in acqua: è il tiro più un colpo di penalità, da rigiocare dalla partenza.",
        },
        {
          type: "ul",
          items: [
            "**Acqua:** +1 colpo, rigiochi da dove avevi tirato.",
            "**Limite di colpi:** quasi tutti i percorsi fissano un massimo per buca, spesso 6. Su GameLake Hops raccoglie la pallina dopo 8 colpi in Facile, Medio e Ogni giorno, e dopo 6 in Difficile, e quel numero vale per la buca.",
            "**Ostacoli mobili:** se una pala del mulino o un tronco che scivola ti respinge la pallina, non c'è penalità. La giochi da dove si ferma.",
          ],
        },
      ],
    },
    {
      heading: "Come funziona la buca in uno",
      blocks: [
        {
          type: "p",
          text: "Una buca in uno (o ace) è mandare la pallina in buca al primo tiro. Nel minigolf succede molto più spesso che nel golf vero, perché le buche sono corte e le sponde possono guidare la pallina. La velocità conta quanto la mira: una pallina che arriva troppo veloce può toccare il bordo della buca e tirare dritto.",
        },
        {
          type: "p",
          text: "Alcuni percorsi danno un premio per una buca in uno all'ultima buca. Su GameLake è il risultato che vale più punti, e Hops festeggia con te.",
        },
      ],
    },
    {
      heading: "Il minigolf su GameLake",
      blocks: [
        {
          type: "p",
          text: "Il [Minigolf](/it/giochi/minigolf/) di GameLake è un percorso in 3D chiamato **Lago delle Ninfee**: 18 buche una dopo l'altra sopra un lago, su green, ponti di legno e pontili. Quando mandi la pallina in buca, la buca successiva è proprio lì e la telecamera ci scivola sopra. Ogni nuova buca si apre con una vista della buca intera, poi la telecamera scende sulla tua pallina. Le regole sono le stesse: vince chi fa meno colpi, l'acqua costa un colpo e ogni buca ha un par.",
        },
        {
          type: "ul",
          items: [
            "**Tirare:** trascina all'indietro dalla tua pallina, come una fionda. Più tiri indietro, più forte è il colpo; lascia per tirare. Al computer le frecce mirano e regolano la forza, e Spazio tira.",
            "**Telecamera:** trascina in qualsiasi altro punto per girare la telecamera e pizzica (o usa la rotellina) per lo zoom. 🔭 guarda avanti, verso la buca successiva, e ⟲ riporta la telecamera sulla tua pallina.",
            "**Facile** sono le prime 9 buche (dalla 1 alla 9), e alla fine puoi continuare con le buche 10–18. **Medio** sono tutte e 18. **Difficile** sono tutte e 18, e la pallina viene raccolta dopo 6 colpi invece di 8. In Facile dei puntini mostrano anche dove rotolerà la pallina e le buche la attirano da più lontano. In Facile e Medio il colore della freccia indica la forza (verde leggero, giallo medio, rosso al massimo); in Difficile è bianca, e mulini e tronchi vanno più veloci.",
            "**Ogni giorno:** sei buche di fila del percorso, uguali per tutti ogni giorno, così puoi confrontare i punteggi.",
            "**Festa:** scegli Online e condividi il link per giocare la stessa buca con fino a 8 giocatori insieme, con un tempo per buca (Hops occupa i posti liberi), oppure Festa con Hops per lo stesso gioco offline. Le palline si urtano e le casse ? aggiungono dispetti: Gelo, Raffica, Nebbia e Scambio.",
            "**Insegnami:** Hops prepara un tiro con la vera fisica, disegna la linea sul percorso e te lo spiega. I giri in cui Insegnami ti ha aiutato contano come allenamento.",
          ],
        },
        {
          type: "p",
          text: "Le buche portano un'idea alla volta: prima ponti e curve, poi respingenti, collinette, sabbia, un mulino, un tronco cavo, stagni, acceleratori che spingono la pallina in salita, due mulini fuori tempo, assi bagnate che scivolano e tronchi che scorrono. Alcune buche hanno una **cassa ?**: passaci dentro per prendere un oggetto (la tua sacca ne tiene tre). La **Pallina fantasma** attraversa respingenti, mulini e tronchi per un putt, la **Buca calamita** attira la pallina da più lontano, la **Pallina appiccicosa** se ne infischia delle pendenze e si ferma prima, e il **Mulligan** ti fa ripetere l'ultimo putt. Tocca un oggetto per attivarlo sul prossimo putt.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 8, shots: [{ angle: 104, power: 85 }] },
          alt: "La buca 8 del Lago delle Ninfee vista dall'alto: un green a U con l'acqua in mezzo, la partenza in fondo al braccio sinistro e la buca in fondo al braccio destro. Una corta corsia a sinistra finisce nella bocca scura di un tronco cavo. Una linea tratteggiata verde lime va dalla partenza dentro il tronco, un arco tratteggiato mostra il passaggio all'interno, e la pallina esce dall'uscita del tronco sul braccio destro, rotolando fino a un anello verde appena sopra la buca.",
          caption:
            "Buca 8, Tunnel del tronco. Invece di fare tutto il giro della U, un tiro a tutta forza nel tronco cavo a sinistra fa uscire la pallina dall'altra parte, a un tocchetto dalla buca.",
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
      "Manda la pallina dalla partenza alla buca con meno colpi possibile, giocandola sempre da dove si ferma. Ogni tiro conta, l'acqua aggiunge un colpo di penalità e alla fine di tutte le buche vince il totale più basso.",
    ],
    [
      "Cos'è il par nel minigolf?",
      "Il par è il numero di colpi che dovrebbe servire a un bravo giocatore su una buca, di solito 2 o 3 nel minigolf. Uno sotto il par è un birdie, uno sopra un bogey. Sul Lago delle Ninfee di GameLake le prime 9 buche fanno par 19 e tutte e 18 par 42.",
    ],
    [
      "C'è un numero massimo di colpi nel minigolf?",
      "Quasi tutti i percorsi lo fissano, spesso 6 colpi per buca, così le buche lente non bloccano il gruppo. Su GameLake la pallina viene raccolta dopo 8 colpi in Facile, Medio e Ogni giorno, e dopo 6 in Difficile.",
    ],
    [
      "Cosa succede se la pallina finisce in acqua nel minigolf?",
      "Aggiungi un colpo di penalità e rigiochi dal punto da cui avevi tirato, quindi il tuffo costa due colpi in tutto.",
    ],
    [
      "Qual è un buon punteggio nel minigolf?",
      "Chiudere al par del percorso o lì vicino è un ottimo giro. Per la maggior parte dei giocatori occasionali qualche colpo sopra il par è normale, e una sola buca in uno basta a rendere bello qualsiasi giro. Su GameLake chiudere al par o sotto vale tre stelle.",
    ],
    [
      "Quante buche ha un percorso di minigolf?",
      "La maggior parte dei percorsi ha 18 buche, quelli più piccoli 9. Il Lago delle Ninfee di GameLake ne ha 18: Facile gioca le prime 9, Medio e Difficile tutte e 18, e Ogni giorno sono sei buche di fila.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
