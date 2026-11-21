import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-ludo-online-with-friends",
  slug: "ludo-online-con-amici",
  game: "ludo",
  title: "Come giocare a Non t'arrabbiare online con gli amici (2-4 giocatori)",
  seoTitle: "Non t'arrabbiare online con amici | GameLake",
  description:
    "Gioca a Non t'arrabbiare online con 2-4 amici: manda un link, inizia quando siete pronti e Hops riempie i posti vuoti. Gratis, senza app né account.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a Non t'arrabbiare online con gli amici, apri [Non t'arrabbiare](/it/giochi/non-ti-arrabbiare/) su GameLake, tocca **Online**, scegli **Sfida un amico**, seleziona **2, 3 o 4 giocatori** e manda a tutti lo stesso link. La partita parte quando tutti i posti sono occupati, oppure premi **Inizia ora con Hops** e la tartaruga Hops riempie i posti vuoti. È gratis, funziona nel browser su qualsiasi telefono o computer e nessuno deve scaricare un'app o creare un account.",
  sections: [
    {
      heading: "Organizza una partita con gli amici",
      blocks: [
        {
          type: "ol",
          items: [
            "Apri [Non t'arrabbiare](/it/giochi/non-ti-arrabbiare/) e tocca **Online**, accanto a Facile, Medio, Difficile e Amici.",
            "Scegli **Sfida un amico**, poi il numero di giocatori: **2, 3 o 4**.",
            "Tocca **Condividi** per mandare il link al gruppo di famiglia o in una chat, oppure **Copia link**. L'anteprima dice qualcosa come \"Ripple318 ti ha invitato a giocare a Non t'arrabbiare\".",
            "Ogni amico che tocca il link prende il primo posto libero. Lo schermo mostra quanti siete al tavolo, per esempio \"2 di 4 al tavolo\".",
            "Quando tutti i posti sono occupati la partita parte da sola. Se qualcuno non può esserci, chi ha creato la partita può premere **Inizia ora con Hops** dopo che si è unito almeno un amico, e Hops gioca i posti vuoti.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: -1 }, { seat: 0, p: -1 }, { seat: 0, p: -1 }, { seat: 0, p: -1 },
              { seat: 1, p: -1 }, { seat: 1, p: -1 }, { seat: 1, p: -1 }, { seat: 1, p: -1 },
              { seat: 2, p: -1 }, { seat: 2, p: -1 }, { seat: 2, p: -1 }, { seat: 2, p: -1 },
              { seat: 3, p: -1 }, { seat: 3, p: -1 }, { seat: 3, p: -1 }, { seat: 3, p: -1 },
            ],
          },
          alt: "Un tabellone di Non t'arrabbiare con quattro basi colorate negli angoli, ognuna con quattro pedine: rosso in basso a sinistra, verde in alto a sinistra, giallo in alto a destra e blu in basso a destra.",
          caption: "Fino a quattro giocatori allo stesso tavolo online, uno per colore.",
        },
        {
          type: "tip",
          text: "Siete tutti nella stessa stanza? Scegli **Amici** invece di Online e passatevi un solo telefono, da 2 a 4 giocatori su un unico schermo.",
        },
      ],
    },
    {
      heading: "Come funziona il gioco online",
      blocks: [
        {
          type: "p",
          text: "Le regole sono quelle classiche del gioco da tavolo: serve un **6** per uscire dalla base, con un 6 si tira ancora ma **tre 6 di fila** fanno perdere il turno, se atterri su un avversario lo rimandi a casa, le stelle e le caselle di partenza sono sicure e per entrare in casa serve il **numero esatto**. Online il dado viene tirato dal server di GameLake, quindi nessuno può truccare il tiro.",
        },
        {
          type: "table",
          head: ["", "Non t'arrabbiare online"],
          rows: [
            ["Giocatori", "2, 3 o 4 (Hops può riempire i posti vuoti)"],
            ["Tempo per turno", "20 secondi"],
            ["Se scade il tempo", "In 3-4 giocatori: muove Hops al posto tuo. In 2 giocatori: perdi la partita"],
            ["Se qualcuno esce", "In una partita da 3 o 4 giocatori, Hops prende le sue pedine"],
            ["Connessione persa", "30 secondi per rientrare"],
            ["Chi inizia", "Cambia a ogni partita"],
          ],
          caption: "I tavoli online tengono vivo il gioco, così nessuno aspetta chi si è allontanato.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 8 }, { seat: 2, p: 34 }, { seat: 1, p: 4 },
              { seat: 3, p: -1 }, { seat: 3, p: -1 }, { seat: 3, p: -1 }, { seat: 3, p: -1 },
            ],
            showSafe: true,
          },
          alt: "Il tabellone di Non t'arrabbiare con otto caselle cerchiate in lime: le quattro caselle di partenza colorate e le quattro stelle. Una pedina rossa e una gialla condividono la stessa stella.",
          caption: "Caselle sicure (cerchiate): quattro caselle di partenza e quattro stelle. Lì nessuno può essere catturato.",
        },
      ],
    },
    {
      heading: "Partita veloce: gioca con qualcuno di nuovo",
      blocks: [
        {
          type: "p",
          text: "Vuoi una partita subito? La **partita veloce** ti abbina alla prossima persona che cerca una partita a Non t'arrabbiare, per una sfida a due. Se entro **20 secondi** non arriva nessuno, Hops prende il posto. Le vittorie contro persone vere finiscono nella scheda **Online** della **Classifica** sotto al gioco.",
        },
      ],
    },
    {
      heading: "Consigli per battere gli amici",
      blocks: [
        {
          type: "ul",
          items: [
            "**Porta fuori le pedine presto.** Più pedine ci sono sul percorso, più scelte hai a ogni tiro.",
            "**Non fermarti da una a sei caselle davanti a un avversario.** È proprio lì che un qualsiasi tiro può prenderti.",
            "**Usa le stelle.** Una pedina su una stella o su una casella di partenza non può essere rimandata a casa.",
            "**Cattura la pedina più avanti di tutte.** Rimandarla a casa costa di più al tuo amico.",
            "**Occhio ai 20 secondi.** Decidi in fretta: a un tavolo più grande muove Hops quando scade il tempo, mentre in una partita a due il tempo scaduto fa perdere.",
          ],
        },
        {
          type: "p",
          text: "Trovi tutte le regole in [come si gioca a Non t'arrabbiare](/it/guide/regole-ludo/), e la [strategia per Non t'arrabbiare](/it/guide/strategia-ludo/) spiega quando correre, quando aspettare e quando inseguire.",
        },
      ],
    },
    {
      heading: "Gratis, senza app e senza account",
      blocks: [
        {
          type: "p",
          text: "Non t'arrabbiare di GameLake funziona nel browser, quindi non devi installare nulla né pagare niente. La prima volta che giochi ricevi in automatico un nome ospite come Ripple318. Non c'è una chat libera, solo sei emote simpatiche come \"👋 Ciao!\" e \"🤝 Bella partita!\", perfette per una partita rilassata in famiglia o con i bambini. Se vuoi, puoi creare un account più tardi per ritrovare i tuoi progressi su un altro dispositivo.",
        },
      ],
    },
  ],
  faq: [
    [
      "Posso giocare a Non t'arrabbiare online con gli amici gratis?",
      "Sì. Apri Non t'arrabbiare su GameLake, scegli Online, poi Sfida un amico, seleziona 2, 3 o 4 giocatori e manda il link. È gratis e non devi scaricare nessuna app.",
    ],
    [
      "Quanti giocatori possono giocare online?",
      "Da due a quattro. Se si uniscono meno amici di quelli che avevi scelto, chi ha creato la partita può premere Inizia ora con Hops e Hops gioca i posti vuoti.",
    ],
    [
      "I miei amici hanno bisogno di un account?",
      "No. Tutti ricevono un nome ospite in automatico. L'account è facoltativo, serve a ritrovare i progressi su un altro dispositivo.",
    ],
    [
      "Cosa succede se qualcuno esce a metà partita?",
      "In una partita da tre o quattro giocatori Hops prende le sue pedine e il gioco continua. In una partita a due vince chi resta.",
    ],
    [
      "Possiamo giocare con un solo telefono?",
      "Sì. Scegli Amici invece di Online e passatevi il telefono, da 2 a 4 giocatori su un solo schermo.",
    ],
  ],
  related: ["how-to-play-ludo", "ludo-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
