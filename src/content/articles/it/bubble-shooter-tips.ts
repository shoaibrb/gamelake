import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "trucchi-bubble-shooter",
  game: "bubbleshooter",
  title: "Trucchi Bubble Shooter: come completare ogni livello",
  seoTitle: "Trucchi Bubble Shooter: completa ogni livello | GameLake",
  description:
    "Completa i livelli di Bolle con meno tiri: fai cadere i grappoli appesi, usa i rimbalzi sulle pareti, scambia le bolle e non farti schiacciare dal soffitto.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per completare un livello di Bolle, **mira alle bolle che reggono i grappoli più grandi**: se le fai scoppiare, tutto quello che è appeso sotto cade in un colpo solo e ti dà il doppio dei punti. **Usa i rimbalzi sulle pareti** per raggiungere i buchi che di ffronte non prenderesti, **scambia** la bolla quando il colore attuale non va bene e non lasciare che le bolle al centro scendano troppo, perché **il soffitto cala di una fila ogni pochi tiri**.",
  sections: [
    {
      heading: "Come funziona un livello",
      blocks: [
        {
          type: "p",
          text: "Punti il cannoncino in basso e spari una bolla alla volta. La bolla si attacca dove tocca un'altra bolla o il soffitto. Se si unisce a un gruppo di **tre o più bolle dello stesso colore**, tutto il gruppo scoppia. Anche le bolle che restano staccate dal soffitto cadono giù. Per vincere devi far sparire tutte le bolle; se una bolla finisce sotto la linea tratteggiata in basso, la partita è persa.",
        },
        {
          type: "p",
          text: "Su GameLake ogni colore ha anche un suo simbolo (cuore, stella, foglia, goccia, luna e fiore), quindi puoi abbinare le bolle sia per colore sia per forma.",
        },
      ],
    },
    {
      heading: "1. Fai cadere i grappoli, non limitarti a farli scoppiare",
      blocks: [
        {
          type: "p",
          text: "Far scoppiare tre bolle ne toglie tre. Far scoppiare le tre da cui **pende** un intero grappolo può toglierne quindici. Prima di ogni tiro, cerca i piccoli gruppi di un colore vicino al soffitto da cui dipende tutto quello che sta sotto. Sono i tuoi bersagli migliori, anche se più in basso c'è un gruppo dello stesso colore più facile da colpire.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "aab..dd..",
              "ab...bff",
              "cc...eecc",
              "d....ab.",
              "......a..",
            ],
            shooter: "d",
            next: "e",
            target: "0,4",
            pop: ["0,4", "0,5", "0,6"],
            fall: [
              "1,5",
              "1,6",
              "1,7",
              "2,5",
              "2,6",
              "2,7",
              "2,8",
              "3,5",
              "3,6",
              "4,6",
            ],
          },
          alt: "Un campo di Bolle. Una bolla blu viene sparata dritta verso il soffitto, accanto a due bolle blu. Sulla destra, da quelle due bolle blu pende un grappolo di dieci bolle di altri colori.",
          caption:
            "Spara il blu dritto verso l'alto, accanto ai due blu sul soffitto. Ne scoppiano tre (verde lime) e le dieci bolle appese (arancione) cadono tutte.",
        },
        {
          type: "p",
          text: "Conviene anche per i punti. Su GameLake ogni bolla fatta scoppiare vale 10 punti e ogni bolla fatta cadere ne vale 20; se ne fai cadere sei o più con un solo tiro, ottieni un bonus di altri 10 punti per ciascuna. Il tiro qui sopra vale 330 punti prima del moltiplicatore della difficoltà; far scoppiare tre bolle sparse da un'altra parte ne varrebbe 30.",
        },
      ],
    },
    {
      heading: "2. Sfrutta i rimbalzi sulle pareti",
      blocks: [
        {
          type: "p",
          text: "Le pareti laterali sono le tue migliori amiche. Una bolla che rimbalza su una parete arriva con un angolo diverso, quindi può raggiungere i buchi nascosti dietro altre bolle o sotto uno sporgenza. La linea di mira di GameLake mostra il rimbalzo: allinea il tiro, controlla dove finisce la linea tratteggiata e spara.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "bbcceeddf",
              "bcceedfd",
              "baaedeff.",
              "..dfeb..",
              "..edfe...",
              "..ce.d..",
            ],
            shooter: "a",
            next: "c",
            target: "3,1",
            bounce: "left",
            pop: ["2,1", "2,2", "3,1"],
          },
          alt: "Una bolla rosa rimbalza sulla parete sinistra e sale in un piccolo buco sotto due bolle rosa sul lato sinistro. Un tiro dritto verso quel buco colpirebbe le bolle appese al centro.",
          caption:
            "Il buco sotto i due rosa è nascosto dietro le bolle centrali. Con il rimbalzo sulla parete sinistra, il rosa ci scivola dentro e ne scoppiano tre.",
        },
        {
          type: "tip",
          text: "Più il bersaglio è vicino alla parete, più in alto sulla parete deve avvenire il rimbalzo. Per un bersaglio più verso il centro, fai rimbalzare più in basso.",
        },
      ],
    },
    {
      heading: "3. Usa lo scambio e pianifica due bolle in anticipo",
      blocks: [
        {
          type: "p",
          text: "Puoi sempre vedere la bolla successiva accanto al cannoncino. Tocca il cannoncino (o premi Scambia) per sparare prima quella. Prima di tirare, guarda entrambe: se il colore attuale non ha un buon posto dove andare ma il prossimo sì, scambia. Se vanno bene tutte e due, gioca quella che prepara l'altra, per esempio piazzando un blu ora in modo che il blu dopo faccia scoppiare un gruppo.",
        },
      ],
    },
    {
      heading: "4. Parcheggia le bolle scomode dove non fanno danni",
      blocks: [
        {
          type: "p",
          text: "A volte nessuna delle due bolle va bene. Non spararla in mezzo al campo: aggiungerebbe un colore estraneo che blocca i tiri futuri e pende più in basso. Mettila vicino a bolle dello stesso colore, dove forma una coppia che scoppierà più tardi, oppure contro i lati, fuori dalle corsie principali.",
        },
      ],
    },
    {
      heading: "5. Resta un passo avanti al soffitto",
      blocks: [
        {
          type: "p",
          text: "Ogni pochi tiri tutto il campo scende di una fila. I puntini sotto il cannoncino contano i tiri che mancano alla prossima discesa. Su GameLake **ogni tiro conta**, anche quelli che fanno scoppiare qualcosa, quindi la discesa arriva sempre prima o poi:",
        },
        {
          type: "table",
          head: [
            "Modalità",
            "Colori",
            "Il soffitto scende ogni",
            "Linea di mira",
            "Punti",
          ],
          rows: [
            ["Facile", "4", "10 tiri", "Intera", "×1"],
            ["Medio", "5", "7 tiri", "Più corta", "×2"],
            ["Difficile", "6", "6 tiri", "Corta", "×3"],
            ["Ogni giorno", "5", "7 tiri", "Più corta", "×2"],
          ],
          caption:
            "Le differenze tra le modalità. Meno colori significa gruppi più grandi dello stesso colore.",
        },
        {
          type: "p",
          text: "Tieni d'occhio le bolle **più basse**, non la media. Una lunga catena che pende al centro arriva alla linea molto prima del resto del campo. Quando il conto alla rovescia è basso, spendi un tiro per eliminare ciò che pende più in basso, anche se non è il tiro che ti dà più punti.",
        },
      ],
    },
    {
      heading: "6. Elimina i colori uno alla volta",
      blocks: [
        {
          type: "p",
          text: "Il cannoncino carica solo i colori ancora presenti nel campo. Quando fai sparire l'ultima bolla di un colore, quel colore non esce più, e ogni tiro ha più probabilità di trovare un abbinamento. Verso la fine del livello, punta ai colori con poche bolle rimaste: toglierli di mezzo rende più facile tutto il resto.",
        },
      ],
    },
    {
      heading: "7. Meno tiri, più stelle",
      blocks: [
        {
          type: "p",
          text: "Quando liberi il campo ottieni un bonus di 500 punti (moltiplicato per il fattore della modalità) e fino a tre stelle. Le stelle dipendono da quanti tiri hai usato rispetto al numero di bolle di partenza, quindi sono le grandi cadute di grappoli a farti guadagnare la terza stella. I tiri che si limitano ad aggiungere bolle al campo ti costano due volte: in stelle e in tempo prima della discesa del soffitto.",
        },
      ],
    },
    {
      heading: "Errori comuni",
      blocks: [
        {
          type: "ul",
          items: [
            "**Far scoppiare il gruppo più facile** invece di quello che regge un grappolo.",
            "**Sparare sempre dritto al centro,** così le bolle si accumulano nel mezzo e arrivano alla linea più in fretta.",
            "**Dimenticare di guardare la bolla successiva** prima di sparare quella attuale.",
            "**Ignorare il conto alla rovescia** e lasciare che la discesa del soffitto spinga una catena bassa oltre la linea.",
          ],
        },
        {
          type: "p",
          text: "Comincia dalla modalità Facile, dove la linea di mira mostra esattamente dove si attaccherà la bolla, per allenarti con i rimbalzi. Poi passa a Medio e Difficile, dove la linea diventa più corta e devi stimare il rimbalzo da solo. Se ti piace questo tipo di rompicapo, prova poi i nostri [trucchi per Blocchi](/it/guide/trucchi-block-puzzle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si vince a Bubble Shooter?",
      "Fai scoppiare tutte le bolle del campo prima che una qualsiasi superi la linea in basso. Mira alle bolle che reggono i gruppi grandi, così interi grappoli cadono in un colpo solo.",
    ],
    [
      "Qual è la migliore strategia a Bubble Shooter?",
      "Abbatti i grappoli facendo scoppiare le bolle da cui pendono, usa i rimbalzi sulle pareti per raggiungere i buchi nascosti, scambia quando il colore attuale non va bene e tieni le bolle più basse lontane dalla linea.",
    ],
    [
      "Come si fanno i rimbalzi a Bubble Shooter?",
      "Mira a una parete laterale invece che alle bolle. La bolla rimbalza con lo stesso angolo, così può raggiungere i buchi dietro altre bolle. La linea di mira tratteggiata di GameLake mostra il rimbalzo.",
    ],
    [
      "Le bolle che cadono danno più punti?",
      "Sì. Su GameLake una bolla fatta cadere vale 20 punti, il doppio di una fatta scoppiare, e se ne fai cadere sei o più con un solo tiro ottieni un bonus di 10 punti per ciascuna.",
    ],
    [
      "Quando scende il soffitto?",
      "Ogni 10 tiri in Facile, ogni 7 in Medio e nella sfida Ogni giorno, ogni 6 in Difficile. I puntini sotto il cannoncino mostrano quanti tiri mancano.",
    ],
    [
      "Posso giocare a Bubble Shooter senza distinguere i colori?",
      "Sì. Ogni colore ha il suo simbolo, quindi chi ha difficoltà a distinguere i colori può abbinare le bolle in base alla forma.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
