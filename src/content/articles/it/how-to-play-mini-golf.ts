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
  updated: "2026-11-15",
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
          diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
          alt: "Buca 2 del Parco delle Siepi, Porta del mulino, vista dall'alto: un prato a strisce diviso a metà da una siepe con una porta a mulino rossa al centro, aiuole rosa ai lati della buca e qualche respingente. La partenza è in basso e la buca con la bandiera rossa in alto. Una linea tratteggiata verde lime va dritta dalla pallina in partenza, attraverso la porta, fino in buca.",
          caption:
            "Buca 2, Porta del mulino: partenza in basso, buca in alto. Un tiro dritto con la forza giusta passa la porta mentre è aperta: buca in uno.",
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
          text: "Su GameLake ogni par è stato fissato da un verificatore che gioca la buca con la vera fisica del gioco: il par è il minor numero di colpi con tiri che funzionano anche se mira o forza sono un po' sbagliate, non un colpo fortunato su mille. Le 9 buche del Parco delle Siepi sono par 29.",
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
          rows: [["Par", "3", "2", "4", "3", "3", "3", "4", "3", "4", "29"], ["Ana", "3", "2", "4", "3", "3", "2", "4", "3", "5", "29"], ["Ben", "4", "1", "4", "3", "4", "3", "5", "3", "4", "31"]],
          caption:
            "Una scheda compilata per il Parco delle Siepi. Ana vince con 29, in par, anche se Ben ha fatto buca in uno alla buca 2.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 0, power: 95 }, { angle: 3, power: 90, tone: "bad" }] },
          alt: "Buca 3 degli Altopiani del Canyon, Archi gemelli, vista dall'alto: un green largo con una grande buca scura nel terreno al centro, un ponte di assi sopra, piccole buche agli angoli e una girandola davanti alla buca a destra. Due linee tratteggiate partono dalla partenza a sinistra. Quella verde lime percorre il ponte e si ferma dall'altra parte. Quella arancione parte un po' più in alto, scivola dal bordo del ponte e finisce nella buca nel terreno, segnata da un anello arancione.",
          caption:
            "Buca 3, Archi gemelli. Il tiro verde lime resta sul ponte di assi. Mirato di qualche grado sbagliato, quello arancione cade nella buca nel terreno, che vale come l'acqua: il tiro più un colpo di penalità, rigiocando da dove hai tirato.",
        },
        {
          type: "ul",
          items: [
            "**Acqua:** +1 colpo, rigiochi da dove avevi tirato.",
            "**Limite di colpi:** quasi tutti i percorsi fissano un massimo per buca, spesso 6. Su GameLake Hops raccoglie la pallina dopo 8 colpi in Facile, Medio e Ogni giorno, e dopo 6 in Difficile, e quel numero vale per la buca.",
            "**Ostacoli in movimento:** se un mulino, una girandola, un tosaerba o una palla di neve sposta la tua pallina, non c'è penalità. Giochi semplicemente da dove si ferma.",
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
          text: "Il [Minigolf](/it/giochi/minigolf/) di GameLake è in 3D e ha quattro percorsi da 9 buche: il **Parco delle Siepi** (prati da giardino e labirinti di siepi), **Città Neon** (labirinti sopra una città di notte), gli **Altopiani del Canyon** (buche rompicapo di roccia rossa che scendono a gradini) e **Picco Gelato** (colline innevate). Scegline uno sulla mappa dei percorsi che si apre prima di ogni partita (il pulsante Menu la riapre). Quando la pallina entra, la telecamera scivola alla buca successiva; ogni buca si apre con una vista d'insieme, poi la telecamera scende sulla tua pallina. Le regole sono le stesse: vince chi fa meno colpi, buche nel terreno e cadute costano un colpo e ogni buca ha il suo par.",
        },
        {
          type: "ul",
          items: [
            "**Tirare:** trascina all'indietro dalla tua pallina, come una fionda. Più tiri indietro, più forte è il colpo; lascia per tirare. Al computer le frecce mirano e regolano la forza, e Spazio tira.",
            "**Telecamera:** trascina in qualsiasi altro punto per girare la telecamera e pizzica (o usa la rotellina) per lo zoom. 🔭 guarda avanti, verso la buca successiva, e ⟲ riporta la telecamera sulla tua pallina.",
            "**Facile, Medio e Difficile** si giocano tutti sulle 9 buche. In Facile dei puntini mostrano dove rotolerà la pallina e le buche la attirano da più lontano. In Facile e Medio il colore della freccia indica la forza (verde piano, giallo medio, rosso pieno); in Difficile è bianca, mulini e ostacoli in movimento sono più veloci e la pallina viene raccolta dopo 6 colpi invece di 8.",
            "**Sfida del giorno:** sei buche del Parco delle Siepi, uguali per tutti ogni giorno, così puoi confrontare i punteggi.",
            "**Festa:** scegli Online e condividi il link per giocare la stessa buca in un massimo di 8 giocatori insieme su qualsiasi percorso, con un tempo per buca (Hops occupa i posti liberi), oppure Festa contro Hops per giocare lo stesso offline. Le palline si urtano e le casse ? aggiungono sabotaggi: Gelo, Raffica, Nebbia, Scambio, Fango e Buca mini.",
            "**Insegnami:** Hops prepara un tiro con la vera fisica, disegna la linea sul percorso e te lo spiega. I giri in cui Insegnami ti ha aiutato contano come allenamento.",
          ],
        },
        {
          type: "p",
          text: "Ogni percorso ha i suoi trucchi: labirinti di siepi, porte a mulino, tosaerba e aiuole nel Parco delle Siepi; barre che girano, barre laser che scorrono, acceleratori e gelatina lenta a Città Neon; salti giù da un gradino, trampolini, buche nel terreno, carrelli e massi che rotolano negli Altopiani del Canyon; pendii, ghiaccio, cumuli di neve, palle di neve che rotolano e pupazzi di neve che camminano a Picco Gelato. Alcune buche hanno una **cassa ?**: passaci dentro per prendere un oggetto (la tua sacca ne tiene tre). La **Pallina fantasma** attraversa respingenti, mulini e ostacoli in movimento per un putt, la **Buca calamita** attira la pallina da più lontano, la **Pallina appiccicosa** si ferma prima e il **Mulligan** ti fa ripetere l'ultimo putt. Tocca un oggetto per attivarlo sul prossimo putt.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 180, power: 82 }] },
          alt: "Buca 6 degli Altopiani del Canyon, Salto della mesa, vista dall'alto: un green tagliato in due da un canyon profondo, con uno stretto ponte di assi in alto e un trampolino al centro rivolto verso l'altra sponda. La partenza è a destra con un acceleratore davanti, la buca a sinistra. Una linea tratteggiata verde lime passa sull'acceleratore e sul trampolino, attraversa il canyon in volo e rotola in buca.",
          caption:
            "Buca 6, Salto della mesa. Invece del ponte stretto, un tiro deciso su acceleratore e trampolino vola sopra il canyon e rotola in buca.",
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
      "Il par è il numero di colpi che dovrebbe servire a un buon giocatore per una buca, di solito da 2 a 4 nel minigolf. Uno sotto il par è un birdie, uno sopra un bogey. Nel Parco delle Siepi di GameLake le 9 buche sono par 29.",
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
      "La maggior parte dei percorsi ha 18 buche, quelli più piccoli 9. GameLake ha quattro percorsi 3D da 9 buche (Parco delle Siepi, Città Neon, Altopiani del Canyon e Picco Gelato), e la Sfida del giorno sono sei buche di fila.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
