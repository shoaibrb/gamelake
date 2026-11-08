import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-batak",
  slug: "regole-batak",
  game: "batak",
  title: "Come si gioca a Batak: le regole del Batak con asta",
  seoTitle: "Regole del Batak: asta, atout e coppie | GameLake",
  description:
    "Regole del Batak: distribuzione, asta (ihale), scelta dell'atout, obbligo di rispondere a seme e rialzare, rottura dell'atout, punteggio, caduta e Batak a coppie.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Il Batak è un gioco di prese turco per **quattro giocatori** con un mazzo da 52 carte. Dopo la distribuzione (13 carte a testa) c'è un'**asta**: ognuno dichiara quante prese farà, almeno 4. Chi offre di più **sceglie l'atout** e porta la prima carta. Devi **rispondere a seme e giocare una carta più alta** se puoi; se non hai il seme devi **tagliare con l'atout**. Ogni presa vale 1 punto. Chi fa l'impegno segna le sue prese; chi non ci arriva **cade** (batar) e perde punti.",
  sections: [
    {
      heading: "Giocatori e carte",
      blocks: [
        {
          type: "p",
          text: "Il Batak si gioca con un normale **mazzo da 52 carte** (l'Asso è la carta più alta) e **quattro giocatori**. Nel **Batak con asta** (ihaleli batak) ognuno gioca per sé; nel **Batak a coppie** (eşli batak) i giocatori seduti uno di fronte all'altro formano una squadra. Il gioco procede verso **destra** (in senso antiorario), come si usa in Turchia.",
        },
        {
          type: "p",
          text: "Puoi provare tutte le regole qui sotto con [Batak su GameLake](/it/giochi/batak/), contro la tartaruga Hops e i suoi amici dello stagno, Shelly e Pip.",
        },
      ],
    },
    {
      heading: "La distribuzione",
      blocks: [
        {
          type: "p",
          text: "Mescola e distribuisci tutte le 52 carte, così ogni giocatore ne ha **13**. Dopo ogni mano il mazziere passa al giocatore a destra.",
        },
      ],
    },
    {
      heading: "L'asta (ihale)",
      blocks: [
        {
          type: "p",
          text: "Partendo dal giocatore alla destra del mazziere, ognuno **dichiara** un numero di prese oppure **passa**. Ogni dichiarazione deve essere **più alta della precedente**. L'impegno minimo è **4** (7 nel Batak a coppie) e il massimo è 13. Chi passa resta fuori dall'asta per questa mano.",
        },
        {
          type: "ul",
          items: [
            "L'asta finisce quando tutti gli altri hanno passato (o qualcuno dichiara 13).",
            "Se i primi tre giocatori passano, **il mazziere è obbligato a prenderla** al minimo o più.",
            "Chi vince l'asta è il **dichiarante** (ihaleyi alan).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["5", "pass", "6", "pass"],
            hand: ["As", "Ks", "Qs", "9s", "6s", "4s", "Ah", "Jh", "5h", "Kd", "8d", "3c", "2c"],
            ring: ["As", "Ks", "Qs", "Ah", "Kd"],
          },
          alt: "Il tavolo con le dichiarazioni: tu 5, Pip passa, Hops 6, Shelly passa. La tua mano: Asso, Re, Donna, 9, 6 e 4 di picche, Asso, Fante e 5 di cuori, Re e 8 di quadri, 3 e 2 di fiori, con le tre picche più alte, l'Asso di cuori e il Re di quadri cerchiati di verde lime.",
          caption: "Sei picche con le tre più alte: ottima mano per giocare con le picche come atout. Hops ha dichiarato 6; puoi rilanciare a 7 oppure passare.",
        },
      ],
    },
    {
      heading: "La scelta dell'atout (koz)",
      blocks: [
        {
          type: "p",
          text: "Il dichiarante sceglie il **seme di atout** (koz) e **porta la prima presa**. Scegli il seme in cui hai più carte e le più alte: l'atout vince qualsiasi presa in cui viene giocato.",
        },
      ],
    },
    {
      heading: "Come si giocano le prese",
      blocks: [
        {
          type: "p",
          text: "Il Batak ha regole più rigide della maggior parte dei giochi di prese:",
        },
        {
          type: "ol",
          items: [
            "**Rispondi a seme.** Se hai una carta del seme di mano, devi giocarla.",
            "**Rialza se puoi.** Se puoi battere la carta più alta di quel seme già presente nella presa, devi farlo (yükseltme zorunluluğu).",
            "**Non hai il seme? Taglia.** Devi giocare un atout, e un atout più alto di quelli già in tavola se ne hai uno.",
            "**Né seme né atout?** Allora puoi giocare qualsiasi carta.",
          ],
        },
        {
          type: "p",
          text: "La presa la vince l'**atout più alto** oppure, se non ci sono atout, la **carta più alta del seme di mano**. Chi vince porta la presa successiva.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            trick: ["Kh", "2s", "Qh", "9h"],
            lead: 3,
            winner: 1,
            ring: ["2s"],
          },
          alt: "Una presa con le picche come atout. Shelly, a destra, ha aperto con il 9 di cuori, tu hai giocato il Re di cuori, Hops in alto la Donna di cuori e Pip, a sinistra, senza cuori, ha tagliato con il 2 di picche, cerchiato di verde lime. Una freccia indica Pip.",
          caption: "Le picche sono atout. Pip non ha cuori, quindi deve tagliare: anche il 2 di picche batte il tuo Re.",
        },
      ],
    },
    {
      heading: "La rottura dell'atout",
      blocks: [
        {
          type: "p",
          text: "L'atout **non si può aprire** finché qualcuno non ha tagliato con un atout un altro seme (koz kırılmadan koz açılmaz). Quando l'atout è rotto, chiunque può aprire con quel seme. Chi ha in mano solo atout può aprire con un atout in qualsiasi momento.",
        },
      ],
    },
    {
      heading: "Punteggio e caduta (batmak)",
      blocks: [
        {
          type: "table",
          head: ["Giocatore", "Prese fatte", "Punti"],
          rows: [
            ["Dichiarante (impegno 6)", "7 prese", "+7"],
            ["Dichiarante (impegno 6)", "5 prese", "−6 (batar)"],
            ["Gli altri giocatori", "qualsiasi", "+1 a presa"],
          ],
          caption: "Ogni presa vale 1 punto. Il dichiarante deve raggiungere l'impegno, altrimenti cade.",
        },
        {
          type: "p",
          text: "Una partita dura un numero fisso di mani (su GameLake 3, 5 o 10). Vince chi ha il **totale più alto**; se c'è un pareggio in testa si gioca ancora una mano.",
        },
      ],
    },
    {
      heading: "Il Batak a coppie (eşli batak)",
      blocks: [
        {
          type: "p",
          text: "Nel Batak a coppie, i giocatori seduti di fronte formano una squadra e le loro prese **si sommano**, anche per l'impegno. L'impegno minimo è **7**. Tutto il resto è uguale. Su GameLake giochi il Batak a coppie con Hops seduto di fronte a te, contro Shelly e Pip.",
        },
        {
          type: "p",
          text: "Vuoi dichiarare meglio? Leggi la nostra [guida alla strategia del Batak](/it/guide/strategia-batak/), oppure [gioca a Batak](/it/giochi/batak/) e premi **Insegnami** per i consigli di Hops su ogni dichiarazione e ogni carta.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quante carte riceve ogni giocatore a Batak?",
      "Tredici. Tutto il mazzo da 52 carte viene distribuito tra i quattro giocatori.",
    ],
    [
      "Qual è l'impegno minimo a Batak?",
      "Quattro nel Batak con asta e sette nel Batak a coppie. Se passano tutti, il mazziere deve prenderla al minimo.",
    ],
    [
      "A Batak bisogna giocare per forza una carta più alta?",
      "Sì. Se puoi battere la carta più alta del seme di mano già presente nella presa, devi farlo. Vale lo stesso per l'atout.",
    ],
    [
      "A Batak si può aprire con l'atout?",
      "Non finché l'atout non è rotto, cioè finché qualcuno non ha tagliato un altro seme. Se hai in mano solo atout, puoi aprire con uno di essi.",
    ],
    [
      "Cosa succede se il dichiarante non fa l'impegno?",
      "Cade (batar) e perde tanti punti quanti ne aveva dichiarati. Gli altri giocatori segnano comunque le prese che hanno fatto.",
    ],
    [
      "Che differenza c'è tra Batak con asta e Batak a coppie?",
      "Nel Batak con asta ognuno gioca da solo e l'impegno minimo è 4. Nel Batak a coppie i giocatori seduti di fronte sono una squadra, le loro prese si sommano e l'impegno minimo è 7.",
    ],
  ],
  related: ["batak-strategy", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
