import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-sea-battle-online-with-friends",
  slug: "battaglia-navale-online-con-amici",
  game: "battleship",
  title: "Come giocare a Battaglia navale online con gli amici",
  seoTitle: "Battaglia navale online con un amico | GameLake",
  description:
    "Gioca a Battaglia navale online con un amico, gratis: invia un link, nascondi le navi in contemporanea e spara a turno. Partita veloce, tempo e FAQ.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a Battaglia navale online con un amico, apri [Battaglia navale](/it/giochi/battaglia-navale/) su GameLake, scegli **Online**, poi **Sfida un amico**, e manda il link che ti viene mostrato. Appena il tuo amico lo apre, nascondete le navi nello stesso momento, premete **Pronto!** e sparate a turno. È gratis, funziona su telefono e computer e a nessuno dei due serve un account.",
  sections: [
    {
      heading: "Invita un amico, passo dopo passo",
      blocks: [
        {
          type: "p",
          text: "Battaglia navale è il classico gioco di navi e di colpi a caso che conosciamo tutti. Su GameLake puoi giocare contro Hops la tartaruga, oppure contro una persona vera a un tavolo online. Ecco come organizzare una partita con qualcuno che conosci:",
        },
        {
          type: "ol",
          items: [
            "Apri [Battaglia navale](/it/giochi/battaglia-navale/) e tocca **Online**, accanto a Facile, Medio e Difficile.",
            "Scegli **Sfida un amico**. GameLake apre un tavolo privato per voi due e ti mostra un link.",
            "Tocca **Condividi** per mandarlo in un messaggio o in una qualsiasi app di chat, oppure **Copia link** e incollalo tu. L'anteprima che vede il tuo amico dice più o meno \"Lily557 ti ha invitato a giocare a Battaglia navale\".",
            "Il tuo amico tocca il link. Si apre il gioco nel suo browser e lo mette al tuo tavolo, senza scaricare nulla e senza registrarsi.",
            "La battaglia inizia appena arriva. Tieni la pagina aperta mentre aspetti.",
          ],
        },
        {
          type: "tip",
          text: "Il link tiene aperto il tavolo fino a un'ora, quindi puoi mandarlo adesso e giocare quando il tuo amico torna a casa. Premi **Annulla** se cambi idea.",
        },
      ],
    },
    {
      heading: "Nascondere le navi e giocare a turno online",
      blocks: [
        {
          type: "p",
          text: "Online, entrambi i giocatori sistemano la flotta **nello stesso momento**, così nessuno aspetta l'altro. Premi **Mescola navi** finché la disposizione ti piace, poi **Pronto!**. Hai circa un minuto: se il tempo scade, viene piazzata per te una flotta casuale valida. Poi si comincia a sparare, e chi spara per primo cambia a ogni partita.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: Array(10).fill(".........."),
            boats: [
              { r: 1, c: 1, len: 5 },
              { r: 3, c: 8, len: 4, vertical: true },
              { r: 4, c: 1, len: 3 },
              { r: 6, c: 4, len: 3, vertical: true },
              { r: 9, c: 7, len: 2 },
            ],
          },
          alt: "Un mare di 10 per 10 con le lettere da A a J e i numeri da 1 a 10, con cinque barche di legno lunghe 5, 4, 3, 3 e 2. Nessuna barca si tocca, nemmeno negli angoli.",
          caption: "Una flotta valida: cinque barche dritte che non si toccano mai. Mescola finché ne trovi una che ti piace, poi premi Pronto!",
        },
        {
          type: "table",
          head: ["", "Battaglia navale online"],
          rows: [
            ["Giocatori", "2"],
            ["Flotta", "5 navi: 5, 4, 3, 3 e 2 caselle, mai a contatto"],
            ["Tempo per nascondere le navi", "Circa 60 secondi (flotta casuale se scade il tempo)"],
            ["Tempo per ogni colpo", "30 secondi"],
            ["Dopo un colpo a segno o un affondamento", "Spari ancora"],
            ["Tempo scaduto su un colpo", "Il turno passa all'altro giocatore"],
            ["Connessione persa", "30 secondi per tornare"],
          ],
          caption: "Il tavolo online segue le stesse regole della partita contro Hops, più un orologio.",
        },
      ],
    },
    {
      heading: "Partita veloce: gioca con qualcuno di nuovo",
      blocks: [
        {
          type: "p",
          text: "Nessun amico a portata di mano? Scegli **Partita veloce**. GameLake ti abbina alla prossima persona che cerca una partita a Battaglia navale. Se nessuno si presenta entro **20 secondi**, Hops prende il posto e giochi contro di lui, così non resti mai a fissare un mare vuoto.",
        },
        {
          type: "p",
          text: "Le vittorie contro persone vere contano nella scheda **Online** della classifica sotto il gioco, per oggi, questa settimana e di sempre. Le partite contro Hops restano nelle classifiche Facile, Medio e Difficile.",
        },
      ],
    },
    {
      heading: "Come battere una persona, non un robot",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cambia disposizione a ogni partita.** Le persone si ricordano dove erano le tue navi l'ultima volta; Hops no.",
            "**Cerca a scacchiera.** Ogni nave è lunga almeno due caselle, quindi sparando a una casella sì e una no le trovi tutte.",
            "**Dopo un colpo a segno, spara intorno,** poi segui la linea quando hai due colpi a segno di fila.",
            "**Salta l'acqua intorno a una nave affondata.** Le navi non si toccano mai, quindi quelle caselle sono sempre vuote.",
            "**Tieni d'occhio l'orologio.** Trenta secondi bastano, ma non lasciare che un pensiero troppo lungo regali la partita al tuo amico.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: [
              "....o.....",
              ".......o..",
              "..o.......",
              "eeeee...t.",
              "exxxe...x.",
              "eeeee...x.",
              "......o.t.",
              ".o........",
              "......o...",
              ".........o",
            ],
            boats: [{ r: 4, c: 1, len: 3, sunk: true }],
          },
          alt: "Il mare dell'altro giocatore a metà partita. Una nave affondata da 3 caselle sta da B5 a D5 con le caselle intorno barrate. Due colpi a segno sono impilati in I5 e I6, con I4 e I7 cerchiate come prossimi colpi.",
          caption: "Una nave affondata (le caselle barrate sono sicuramente acqua) e due colpi a segno in colonna: spara in I4 o in I7.",
        },
        {
          type: "p",
          text: "Per il piano di ricerca completo, leggi la [strategia di Battaglia navale](/it/guide/strategia-battaglia-navale/). Sei alle prime armi? Parti da [come si gioca a Battaglia navale](/it/guide/regole-battaglia-navale/).",
        },
      ],
    },
    {
      heading: "Gratis, senza account e adatto a tutta la famiglia",
      blocks: [
        {
          type: "p",
          text: "Giocare online non costa niente e non ti devi registrare. La prima volta che giochi, GameLake ti dà un nome da ospite come Lily557, ed è il nome che vede il tuo amico. Non c'è una chat libera: i giocatori possono solo mandare sei emote simpatiche come \"👋 Ciao!\", \"👍 Bella mossa!\" e \"🤝 Bella partita!\". Se vuoi tenere i tuoi progressi su un altro telefono o computer, puoi creare un account più avanti, ma non sei obbligato.",
        },
      ],
    },
  ],
  faq: [
    [
      "Posso giocare a Battaglia navale online con un amico gratis?",
      "Sì. Apri Battaglia navale, scegli Online, poi Sfida un amico, e manda il link. Il gioco è gratis su telefono, tablet e computer, senza scaricare nulla.",
    ],
    [
      "Ci serve un account per giocare online?",
      "No. GameLake dà a ogni giocatore un nome da ospite in automatico. Puoi creare un account più avanti se vuoi tenere i progressi su un altro dispositivo.",
    ],
    [
      "Uno di noi può giocare da telefono e l'altro da computer?",
      "Sì. Il gioco funziona in qualsiasi browser moderno, quindi un telefono può giocare contro un portatile, un tablet o un altro telefono.",
    ],
    [
      "Cosa succede se nessuno entra nella mia partita?",
      "Il tavolo di un amico resta aperto fino a un'ora mentre aspetti. Nella Partita veloce, se nessuno si presenta entro 20 secondi, Hops la tartaruga prende il posto e giochi contro di lui.",
    ],
    [
      "Possiamo rigiocare dopo una partita?",
      "Sì. Quando la partita finisce, premete entrambi Rivincita. Il tavolo tiene il punteggio tra una partita e l'altra, e chi spara per primo cambia ogni volta.",
    ],
  ],
  related: ["how-to-play-sea-battle", "sea-battle-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
