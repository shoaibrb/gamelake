import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "come-giocare-a-bubble-shooter",
  game: "bubbleshooter",
  title: "Come giocare a Bubble Shooter: regole e consigli",
  seoTitle: "Come giocare a Bubble Shooter: regole e consigli | GameLake",
  description:
    "Le regole di Bubble Shooter per principianti: mira e rimbalzi, tris di colori, bolle che cadono, soffitto che scende, punteggio, stelle e livelli.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "In Bubble Shooter mira con il lanciatore in basso e spara bolle colorate verso il campo. Una bolla si attacca dove tocca, e quando forma un gruppo di **tre o più dello stesso colore**, scoppia. Le bolle rimaste appese senza più niente che le regga cadono e ti danno punti bonus. Ogni tanto **il soffitto scende di una fila**: devi eliminare tutte le bolle prima che una superi la linea in basso.",
  sections: [
    {
      heading: "L'obiettivo",
      blocks: [
        {
          type: "p",
          text: "Un campo di bolle è appeso in cima allo schermo. Il tuo compito è eliminarle tutte. Vinci quando l'ultima bolla scoppia o cade, e perdi se una bolla finisce sotto la linea tratteggiata vicino al lanciatore. L'idea nasce dal gioco da sala giochi Puzzle Bobble del 1994, e da allora ne sono usciti innumerevoli cloni. Questa guida spiega le regole di [Bolle di GameLake](/it/giochi/bubble-shooter/), che resta fedele alla formula classica.",
        },
      ],
    },
    {
      heading: "Mirare e sparare",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mira** trascinando (o tenendo premuto) in un punto qualsiasi sopra il lanciatore. Una linea tratteggiata mostra il percorso della bolla.",
            "**Spara** lasciando andare. Con il computer puoi anche mirare con le frecce e sparare con la barra spaziatrice.",
            "**Fai rimbalzare** i colpi sulle pareti laterali per raggiungere bolle che non riesci a colpire in linea retta. La linea di mira mostra il primo rimbalzo.",
            "La bolla vola finché non tocca un'altra bolla o il soffitto, poi si attacca nel buco più vicino.",
          ],
        },
        {
          type: "p",
          text: "Il campo è disposto a nido d'ape: file di 9 bolle si alternano a file di 8 che stanno mezza bolla più a destra, così ogni bolla può toccarne fino a sei.",
        },
      ],
    },
    {
      heading: "Il tris: come scoppiano le bolle",
      blocks: [
        {
          type: "p",
          text: "Quando la tua bolla si ferma a contatto con altre dello **stesso colore**, conta tutto il gruppo collegato, compresa la bolla nuova. Con tre o più, il gruppo scoppia. Due non bastano: la bolla resta lì, e può comunque servire come base per un tris futuro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "Un campo di bolle colorate. Il lanciatore ha una bolla blu a goccia, puntata verso un buco accanto a due bolle blu. La bolla nuova e le due bolle blu che tocca sono cerchiate di verde lime.",
          caption:
            "La bolla blu si ferma accanto a due blu. Si forma un gruppo di tre, quindi scoppiano tutte e tre.",
        },
        {
          type: "p",
          text: "In GameLake ogni colore ha anche un suo simbolo: cuore rosa, stella gialla, foglia verde, goccia blu, luna viola e fiore arancione. Puoi quindi abbinare le bolle anche per forma, oltre che per colore.",
        },
      ],
    },
    {
      heading: "Le bolle che cadono",
      blocks: [
        {
          type: "p",
          text: "Dopo uno scoppio, tutte le bolle che non sono più collegate al soffitto, attraverso una catena di altre bolle, cadono dal campo. Il loro colore non conta. Le bolle che cadono valgono il doppio, ed è così che i livelli grandi si ripuliscono in fretta.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "Un campo in cui un grappolo di sette bolle pende da due bolle blu in alto. Il colpo completa un gruppo blu di tre, cerchiato di verde lime, e le sette bolle appese sotto sono cerchiate con linee tratteggiate arancioni.",
          caption:
            "Facendo scoppiare i tre blu (lime) stacchi le sette bolle sotto (arancione tratteggiato). In GameLake questo colpo vale 240 punti prima del moltiplicatore di difficoltà.",
        },
      ],
    },
    {
      heading: "Il soffitto e la linea",
      blocks: [
        {
          type: "p",
          text: "Ogni colpo ti avvicina alla prossima **discesa del soffitto**: quando il conteggio finisce, tutto il campo scende di una fila. I puntini sotto il lanciatore mostrano quanti colpi restano, e **ogni** colpo conta, anche quelli che fanno scoppiare qualcosa.",
        },
        {
          type: "p",
          text: "Se una bolla finisce sotto la linea tratteggiata, la partita è finita. Tieni d'occhio le bolle **più basse**, non l'altezza media del campo: un solo filo che pende al centro arriva alla linea per primo.",
        },
      ],
    },
    {
      heading: "Scambio e bolla successiva",
      blocks: [
        {
          type: "p",
          text: "Accanto al lanciatore vedi sempre la **bolla successiva**. Tocca il lanciatore (o premi Scambia, oppure S sulla tastiera) per invertirle. Lo scambio è gratis e puoi farlo quante volte vuoi prima di sparare.",
        },
        {
          type: "p",
          text: "Il lanciatore carica solo colori che sono **ancora nel campo**. Quando elimini l'ultima bolla di un colore, quel colore non esce più, quindi la fine del livello diventa più facile man mano che i colori spariscono.",
        },
      ],
    },
    {
      heading: "Livelli di difficoltà e sfida del giorno",
      blocks: [
        {
          type: "table",
          head: [
            "Livello",
            "Colori",
            "File iniziali",
            "Il soffitto scende ogni",
            "Linea di mira",
            "Punti ×",
          ],
          rows: [
            ["Facile", "4", "6", "10 colpi", "Intera, fino al punto in cui si attacca", "1"],
            ["Medio", "5", "7", "7 colpi", "Media", "2"],
            ["Difficile", "6", "8", "6 colpi", "Corta", "3"],
            ["Ogni giorno", "5", "7", "7 colpi", "Media", "2"],
          ],
          caption:
            "Il livello Ogni giorno è uguale per tutti i giocatori, cambia a mezzanotte e ha una sua Classifica.",
        },
        {
          type: "p",
          text: "Il livello Facile parte anche con gruppi più grandi dello stesso colore, quindi ci sono più combinazioni già pronte. In Difficile i colori sono più mescolati e la linea di mira corta ti costringe a valutare da solo i tiri lunghi e quelli di sponda.",
        },
      ],
    },
    {
      heading: "Punteggio e stelle",
      blocks: [
        {
          type: "table",
          head: ["Cosa succede", "Punti"],
          rows: [
            ["Ogni bolla che scoppia", "10"],
            ["Ogni bolla che cade", "20"],
            ["Sei o più cadono con un solo colpo", "+10 in più per ciascuna"],
            ["Campo ripulito", "500 di bonus"],
          ],
          caption:
            "Poi tutto viene moltiplicato per il moltiplicatore del livello: ×1 in Facile, ×2 in Medio e in Ogni giorno, ×3 in Difficile.",
        },
        {
          type: "p",
          text: "Quando ripulisci il campo ottieni anche **da una a tre stelle**, in base a quanti colpi hai usato rispetto alle bolle di partenza. Per tre stelle non devi usare più colpi del 30% delle bolle iniziali, per due il 50%. In Facile, con 51 bolle iniziali, sono 15 colpi o meno per tre stelle.",
        },
      ],
    },
    {
      heading: "Cinque consigli per iniziare",
      blocks: [
        {
          type: "ol",
          items: [
            "**Punta a ciò che regge il resto.** Far scoppiare tre bolle vicino alla cima può staccare un intero grappolo, con molti più punti di tre bolle in basso.",
            "**Usa le pareti.** Un tiro di sponda porta la bolla dietro agli ostacoli e sotto le sporgenze.",
            "**Guarda la bolla successiva prima di sparare.** Se quella attuale non ha un buon posto dove andare, scambiala.",
            "**Parcheggia i colori scomodi** vicino a bolle dello stesso colore, o ai lati, mai nel mezzo dove bloccano i tiri futuri.",
            "**Controlla il conto alla rovescia.** Subito prima che il soffitto scenda, occupati di ciò che pende più in basso.",
          ],
        },
        {
          type: "p",
          text: "Per saperne di più su tiri di sponda, pianificazione a due bolle di distanza e come ottenere tre stelle, leggi la nostra [guida ai trucchi per Bubble Shooter](/it/guide/trucchi-bubble-shooter/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca a Bubble Shooter?",
      "Mira con il lanciatore e spara le bolle verso il campo. Quando una bolla si unisce ad altre due o più dello stesso colore, scoppiano, e le bolle rimaste appese cadono. Ripulisci tutto il campo prima che una bolla superi la linea in basso.",
    ],
    [
      "Quante bolle servono per fare un abbinamento?",
      "Tre o più dello stesso colore, contando anche la bolla appena sparata. Due bolle dello stesso colore restano nel campo.",
    ],
    [
      "Perché alcune bolle cadono senza scoppiare?",
      "Le bolle devono essere collegate al soffitto tramite altre bolle. Quando fai scoppiare quelle che reggevano un gruppo, tutto ciò che sta sotto cade, di qualsiasi colore sia.",
    ],
    [
      "Quando scende il soffitto?",
      "Dopo un numero fisso di colpi: ogni 10 in Facile, 7 in Medio e in Ogni giorno, 6 in Difficile. I puntini sotto il lanciatore fanno il conto alla rovescia.",
    ],
    [
      "Come si ottengono tre stelle a Bubble Shooter?",
      "Ripulisci il campo usando non più colpi del 30% delle bolle di partenza. Il modo per riuscirci è far cadere grossi grappoli di bolle.",
    ],
    [
      "Bubble Shooter è gratis su GameLake?",
      "Sì. È gratis nel browser, su telefono, tablet o computer, senza scaricare nulla e senza account.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
