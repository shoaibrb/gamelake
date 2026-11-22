import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-ping-pong",
  slug: "regole-ping-pong",
  game: "tabletennis",
  title: "Come si gioca a ping pong: regole, punteggio e servizio",
  seoTitle: "Regole del ping pong: punteggio e servizio | GameLake",
  description:
    "Scopri come si gioca a ping pong: regole base, come funziona il punteggio a 11, chi serve e quando, come battere un servizio valido e come si gioca online.",
  published: "2026-11-08",
  updated: "2026-11-13",
  answer:
    "Per giocare a ping pong, due giocatori si rimandano una pallina leggera sopra una rete usando le racchette. Fai punto quando l'avversario sbaglia, colpisce la rete o manda la pallina fuori dal tavolo. Una partita arriva a **11 punti, con almeno 2 di scarto**; il servizio passa all'altro giocatore **ogni due punti**, e a ogni punto una volta arrivati al 10–10.",
  sections: [
    {
      heading: "Cosa serve e qual è lo scopo del gioco",
      blocks: [
        {
          type: "p",
          text: "Il ping pong (lo sport ufficiale si chiama tennis tavolo) si gioca su un tavolo diviso a metà da una rete bassa. Ogni giocatore ha una racchetta e c'è una pallina piccola e leggera. Lo scopo è semplice: continua a rimandare la pallina nella metà campo dell'avversario finché lui non riesce più a rispondere.",
        },
        {
          type: "p",
          text: "Vuoi solo scambi veloci, senza regole da imparare? Gioca a [Ping Pong](/it/giochi/ping-pong/), il nostro gioco arcade: fai scorrere la racchetta, apri l'angolo con il bordo e sfida Hops, un amico sullo stesso dispositivo o qualcuno online.",
        },
        {
          type: "p",
          text: "Un tavolo regolamentare è lungo 2,74 m e largo 1,525 m, la rete è alta 15,25 cm e la pallina ha un diametro di 40 mm. Ma non serve niente di tutto questo per fare una partitella sul tavolo della cucina, e non serve nemmeno un tavolo per allenarsi: il [gioco di tennis da tavolo di GameLake](/it/giochi/tennis-da-tavolo/) funziona su telefono e computer.",
        },
      ],
    },
    {
      heading: "Le regole di base",
      blocks: [
        {
          type: "ol",
          items: [
            "Chi serve dà il via a ogni punto. La pallina deve rimbalzare una volta nella metà campo di chi serve, passare sopra la rete e rimbalzare nella metà campo di chi riceve.",
            "Dopo il servizio, ogni giocatore deve lasciar rimbalzare la pallina **una volta** nella propria metà campo, poi rimandarla in modo che cada dall'altra parte. Non puoi colpirla al volo, cioè prima che rimbalzi.",
            "Fai punto se l'avversario manca la pallina, la lascia rimbalzare due volte, la manda in rete o la colpisce in modo che non cada nella tua metà campo.",
            "Una pallina che sfiora la rete durante lo scambio e cade comunque dall'altra parte è buona. Si continua a giocare.",
            "Se un servizio tocca la rete e poi cade nel punto giusto, è un **let**: nessuno segna e si ripete il servizio.",
            "Non puoi toccare il tavolo con la mano libera né spostarlo mentre si gioca un punto.",
          ],
        },
        {
          type: "tip",
          text: "Anche il gioco di GameLake segue queste regole: la pallina deve rimbalzare dall'altra parte, un colpo in rete o fuori dal tavolo ti fa perdere il punto, e lo stesso vale per due rimbalzi nella tua metà. Solo Ping Pong, il nostro gioco arcade a parte, mantiene la versione arcade più semplice, in cui la pallina arriva dritta verso di te e fai punto quando supera l'altra racchetta.",
        },
      ],
    },
    {
      heading: "Come funziona il punteggio",
      blocks: [
        {
          type: "p",
          text: "Ogni scambio assegna un punto, chiunque abbia servito. Il primo giocatore che arriva a **11 punti** vince la partita, ma solo con **due punti** di vantaggio. Sul 10–10 (parità) si continua finché uno dei due è avanti di due punti, quindi una partita può finire 12–10, 13–11 o anche più tardi.",
        },
        {
          type: "table",
          head: ["Punteggio", "Cosa succede"],
          rows: [
            ["11–9", "Partita finita: 11 punti con due di scarto."],
            ["11–10", "Non è ancora finita: lo scarto è di un solo punto."],
            ["10–10", "Parità: vince chi per primo si porta avanti di due punti."],
            ["12–10", "Partita finita dopo la parità."],
          ],
          caption: "Quando finisce una partita di ping pong.",
        },
        {
          type: "p",
          text: "Gli incontri ufficiali si giocano al meglio di tre, cinque o sette partite. Le vecchie regole prevedevano partite a 21 punti con cinque servizi a testa; il regolamento internazionale è passato a 11 punti nel 2001, ed è quello che giocano quasi tutti oggi, GameLake compreso.",
        },
      ],
    },
    {
      heading: "Chi serve e quando",
      blocks: [
        {
          type: "p",
          text: "I giocatori si alternano al servizio per **due punti ciascuno**. Dopo ogni due punti il servizio passa all'altro giocatore, a prescindere da chi li ha vinti. Una volta arrivati al **10–10**, il servizio cambia invece dopo **ogni** punto, così nessuno serve due volte di fila quando la partita è in bilico.",
        },
        {
          type: "table",
          head: ["Punti", "Chi serve"],
          rows: [
            ["1° e 2°", "Giocatore A"],
            ["3° e 4°", "Giocatore B"],
            ["5° e 6°", "Giocatore A"],
            ["… e così via …", "due servizi a testa"],
            ["Dal 10–10", "un servizio a testa, a turno"],
          ],
          caption: "Ordine dei servizi in una partita in cui serve per primo il giocatore A.",
        },
        {
          type: "p",
          text: "Chi ha risposto per primo in un set serve per primo nel successivo. Su GameLake la stessa regola dei due servizi a testa, con un servizio a testa dal 10–10, è già inclusa.",
        },
      ],
    },
    {
      heading: "Come battere un servizio valido",
      blocks: [
        {
          type: "ol",
          items: [
            "Mettiti dietro il tuo lato del tavolo. Tieni la pallina ferma sul **palmo della mano aperta e piatta**, sopra l'altezza del tavolo.",
            "Lanciala **dritta verso l'alto per almeno 16 cm** senza darle effetto con le dita.",
            "Colpiscila mentre scende, da dietro la linea di fondo, in modo che rimbalzi **una volta nella tua metà campo** e poi una volta in quella dell'avversario.",
            "Tieni la pallina sempre visibile all'avversario: non nasconderla dietro il corpo o il braccio.",
          ],
        },
        {
          type: "p",
          text: "Nel singolo puoi servire da qualsiasi punto del tavolo verso qualsiasi punto. Nel doppio il servizio deve andare in diagonale, dalla tua metà destra alla metà destra dell'avversario: ecco a cosa serve la linea centrale.",
        },
        {
          type: "tip",
          text: "I principianti perdono la maggior parte dei servizi lanciando la pallina e tirando forte. Un servizio dolce e basso che rimbalza vicino alla rete è più difficile da attaccare di uno veloce.",
        },
      ],
    },
    {
      heading: "Come si gioca nella versione di GameLake",
      blocks: [
        {
          type: "p",
          text: "Su GameLake il ping pong si gioca sul serio, in un club al neon visto in 3D da dietro la tua racchetta. Muovi la racchetta di lato e anche avanti e indietro (sul telefono scorri verso l'alto per avanzare e verso il basso per arretrare; sul computer usa il mouse o le frecce), e lei colpisce la pallina dove la incontra dopo il rimbalzo, quindi puoi avanzare e prenderla presto. La pallina ha altezza, rimbalza sul tavolo, può toccare la rete o uscire, e due rimbalzi nella tua metà ti fanno perdere il punto. Si gioca a 11, con 2 punti di vantaggio, e il servizio cambia ogni due punti.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            zones: true,
            rival: null,
            maxWidth: 360,
          },
          alt: "La vista 3D del gioco da dietro la tua racchetta rossa: ne partono cinque tiri tratteggiati. Quello centrale (lime) cade a metà del campo avversario, due (ciano) cadono più larghi e i due più esterni (arancioni) cadono oltre le linee laterali, segnati con ✕. Degli anelli segnano dove cade ciascuno.",
          caption:
            "Tracciato con la fisica del gioco: il centro della racchetta è una risposta sicura; più la pallina la tocca lontano dal centro, più va larga, e il bordo estremo le fa mancare il tavolo.",
        },
        {
          type: "ul",
          items: [
            "**Racchetta**: il centro della racchetta è una risposta sicura; il bordo manda la pallina larga e può farle mancare il tavolo.",
            "**Effetto**: spingi la racchetta in avanti contro la pallina mentre colpisci per il topspin, più veloce, basso e profondo; tirala indietro per il backspin, più lento, con un arco più alto e corto. Se muovi la racchetta di lato mentre colpisci, la pallina curva.",
            "**Schiacciata**: scorri in diagonale (avanti e da un lato) mentre colpisci e schiacci. Le tue risposte in uno scambio riempiono anche una barra della potenza: quando è piena, tocca SCHIACCIATA (o premi S) e il colpo successivo è una schiacciata veloce e profonda.",
            "**Modalità**: il Tour, una scala di avversari con il loro stile e un boss ogni 5 partite; Facile, Medio o Difficile contro Hops.",
          ],
        },
        {
          type: "p",
          text: "Sei alle prime armi? Attiva **Insegnami** e Hops ti mostra dove rimbalzerà la pallina e un anello luminoso dove mettere la racchetta, e ti spiega il centro sicuro, il bordo e gli effetti. Per vincere più punti, leggi i nostri [consigli per il ping pong](/it/guide/consigli-ping-pong/).",
        },
        {
          type: "p",
          text: "Vuoi qualcosa di più veloce? [Ping Pong](/it/giochi/ping-pong/) è la versione arcade: niente rimbalzi da contare, solo scambi veloci visti dall'alto. Sfida Hops in Facile, Medio o Difficile, oppure un amico.",
        },
      ],
    },
  ],
  faq: [
    [
      "Fino a quanti punti si gioca una partita di ping pong?",
      "Una partita arriva a 11 punti e serve uno scarto di almeno due. Sul 10–10 si continua finché uno dei due è avanti di due punti.",
    ],
    [
      "Ogni quanto si cambia il servizio nel ping pong?",
      "Ogni due punti. Dal 10–10 in poi il servizio cambia dopo ogni punto.",
    ],
    [
      "Nel ping pong bisogna vincere con due punti di scarto?",
      "Sì. Servono almeno 11 punti e due di vantaggio, quindi una partita può finire 11–9, 12–10, 13–11 e così via.",
    ],
    [
      "Nel ping pong la pallina può toccare la rete?",
      "Durante lo scambio sì: se sfiora la rete e cade dall'altra parte, si continua. Nel servizio, una pallina che tocca la rete e cade nel punto giusto è un let e si ripete il servizio.",
    ],
    [
      "Si può giocare a ping pong online con un amico?",
      "Sì. Su GameLake scegli Online, poi Sfida un amico, e manda il link. Le partite online usano la versione arcade del gioco: giocate insieme, ognuno sul proprio schermo, e il tavolo arbitra ogni colpo.",
    ],
  ],
  related: [
    "ping-pong-tips",
    "ping-pong-vs-table-tennis",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
