import type { TranslatedArticle } from "../types";
import { START_POSITION } from "./how-to-set-up-a-chess-board";

const article: TranslatedArticle = {
  source: "play-chess-online-with-friends",
  slug: "scacchi-online-con-amici",
  game: "chess",
  title: "Come giocare a scacchi online con un amico",
  seoTitle: "Giocare a scacchi online con un amico | GameLake",
  description:
    "Gioca a scacchi online con un amico, gratis: manda un link, usa l'orologio 10 + 5 e scambiate i colori a ogni partita. Senza account né download.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a scacchi online con un amico, apri [Scacchi](/it/giochi/scacchi/) su GameLake, tocca **Online**, scegli **Sfida un amico** e mandagli il link. La partita parte appena lo apre. Ogni giocatore ha **10 minuti** di tempo, con **5 secondi** in più dopo ogni mossa; i colori si scambiano a ogni partita e tutte le regole (arrocco, presa al varco, promozione) sono controllate per te. Puoi anche offrire la patta o abbandonare. È gratis e a nessuno dei due serve un account.",
  sections: [
    {
      heading: "Invita un amico, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Apri [Scacchi](/it/giochi/scacchi/) e tocca **Online**, accanto a Facile, Medio, Difficile e 2 giocatori.",
            "Scegli **Sfida un amico**. GameLake apre un tavolo privato e ti mostra un link.",
            "Tocca **Condividi** per mandarlo con una qualsiasi app di chat, oppure **Copia link**. L'anteprima dice qualcosa come \"Comet562 ti ha invitato a giocare a Scacchi\".",
            "Il tuo amico tocca il link e arriva al tuo tavolo direttamente nel browser, da telefono o da computer.",
            "La partita parte subito. Hops ti dice che colore hai in questa partita; la scacchiera si gira in modo che i tuoi pezzi siano sempre in basso.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: START_POSITION, highlight: ["d1", "e1"] },
          alt: "Una scacchiera nella posizione iniziale, con la donna bianca in d1 e il re bianco in e1 evidenziati.",
          caption: "La partenza classica: la donna sul proprio colore (d1), il re accanto a lei. Muove per primo il Bianco.",
        },
      ],
    },
    {
      heading: "Come funzionano gli scacchi online",
      blocks: [
        {
          type: "table",
          head: ["", "Scacchi online"],
          rows: [
            ["Orologio", "10 minuti a testa, più 5 secondi a ogni mossa (10 + 5)"],
            ["Tempo scaduto", "La partita va all'altro giocatore"],
            ["Colori", "Si scambiano a ogni partita, così le rivincite sono eque"],
            ["Regole", "Regole complete: arrocco, presa al varco, promozione, stallo"],
            ["Patte", "Stallo, triplice ripetizione, regola delle 50 mosse, materiale insufficiente"],
            ["Offri patta / Abbandona", "L'avversario accetta o rifiuta la patta; per abbandonare basta un secondo tocco"],
            ["Connessione persa", "30 secondi per rientrare"],
            ["Dopo la partita", "Premete entrambi Rivincita; il tavolo tiene il punteggio. La revisione della partita valuta ogni mossa"],
          ],
          caption: "È un orologio per tutta la partita con un bonus: 10 minuti a testa, più 5 secondi dopo ogni mossa. Gli orologi partono dopo la prima mossa di entrambi i giocatori.",
        },
        {
          type: "p",
          text: "Nessun amico libero in questo momento? La **partita rapida** ti abbina alla prossima persona che cerca una partita a scacchi. Se entro **20 secondi** non si presenta nessuno, si siede al tavolo Hops la tartaruga, che risponde da solo alle offerte di patta. Le vittorie contro persone vere finiscono nella scheda **Online** della **Classifica**, sotto la scacchiera.",
        },
        {
          type: "tip",
          text: "Siete seduti allo stesso tavolo? Scegli **2 giocatori**: condividete una sola scacchiera su un solo schermo e l'orologio è facoltativo (tocca il pulsante dell'orologio sulla barra del giocatore).",
        },
      ],
    },
    {
      heading: "Un'apertura semplice per cominciare",
      blocks: [
        {
          type: "p",
          text: "Se tu e il tuo amico state ancora imparando, queste prime mosse portano fuori i pezzi in fretta ed è difficile sbagliare: un pedone al centro, un cavallo verso il centro, poi un alfiere che punta la debole casa f7.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: START_POSITION.map((p) =>
              p === "Pe2" ? "Pe4" : p === "pe7" ? "pe5" : p === "Ng1" ? "Nf3" : p === "nb8" ? "nc6" : p === "Bf1" ? "Bc4" : p,
            ),
            highlight: ["e4", "f3", "c4"],
            arrows: [["c4", "f7"]],
          },
          alt: "Una scacchiera dopo 1. e4 e5 2. Cf3 Cc6 3. Ac4. Il pedone bianco in e4, il cavallo in f3 e l'alfiere in c4 sono evidenziati, con una freccia dall'alfiere in c4 al pedone nero in f7.",
          caption: "Dopo 1. e4 e5 2. Cf3 Cc6 3. Ac4: pedone, cavallo e alfiere in gioco, e l'alfiere punta f7.",
        },
        {
          type: "p",
          text: "Attenzione alla trappola in quattro mosse su f7 nel [matto del barbiere](/it/guide/matto-in-4-mosse-scacchi/), e se qualcuno al tavolo ha bisogno di un ripasso dai un'occhiata a [come si muovono i pezzi degli scacchi](/it/guide/come-si-muovono-i-pezzi-scacchi/).",
        },
      ],
    },
    {
      heading: "Gratis, senza account e sicuro per i bambini",
      blocks: [
        {
          type: "p",
          text: "Gli scacchi online su GameLake sono gratis e senza registrazione: la prima volta che gioca, ogni giocatore riceve in automatico un nome ospite. Non c'è una chat aperta, solo sei emote amichevoli come \"👋 Ciao!\", \"👍 Bella mossa!\" e \"🤝 Bella partita!\", quindi è un modo sicuro perché un bambino giochi con un nonno o con un compagno di scuola. Puoi creare un account più tardi per ritrovare i tuoi progressi su un altro dispositivo.",
        },
      ],
    },
  ],
  faq: [
    [
      "Posso giocare a scacchi online con un amico gratis?",
      "Sì. Apri Scacchi su GameLake, scegli Online, poi Sfida un amico, e manda il link. La partita parte quando il tuo amico lo apre.",
    ],
    [
      "Ci serve un account?",
      "No. GameLake dà a ogni giocatore un nome ospite in automatico. Puoi creare un account più tardi, se vuoi ritrovare i tuoi progressi su un altro dispositivo.",
    ],
    [
      "Quanto tempo ho a disposizione?",
      "10 minuti a testa, più 5 secondi dopo ogni mossa (10 + 5). Gli orologi partono dopo la prima mossa di entrambi i giocatori; se il tuo scade, la partita va all'altro giocatore.",
    ],
    [
      "Chi gioca con il Bianco?",
      "I colori si scambiano a ogni partita. Hops ti dice all'inizio se hai il Bianco o il Nero, e il Bianco muove sempre per primo.",
    ],
    [
      "Posso annullare una mossa online?",
      "No. Annulla è disponibile solo contro Hops in Facile e Medio. Contro una persona ogni mossa conta, ma puoi offrire la patta o abbandonare.",
    ],
  ],
  related: ["how-chess-pieces-move", "how-to-set-up-a-chess-board", "how-to-win-chess-in-4-moves"],
};

export default article;

