import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-groups-strategy",
  slug: "strategia-gruppi-di-parole",
  game: "groups",
  title: "Strategia per Gruppi di parole: come risolvere ogni schema",
  seoTitle: "Gruppi di parole: strategia per risolvere ogni schema | GameLake",
  description:
    "Trucchi per i giochi di connessioni tra parole: parti dalla parola con una sola casa, conta le false piste, prova i completamenti e cerca dentro le parole lunghe.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "La migliore strategia per un puzzle di Gruppi di parole è **trovare una parola che può appartenere a un solo gruppo** e costruire quel gruppo intorno a lei, invece di prendere le prime quattro parole che sembrano simili. Se **cinque o più parole** sembrano adatte a uno stesso gruppo, una è una falsa pista e appartiene altrove. Per i gruppi più difficili, **prova ogni parola con uno spazio vuoto** prima o dopo (PORTA___, ___FERRO) e **cerca dentro le parole lunghe** altre parole nascoste.",
  sections: [
    {
      heading: "1. Non inviare le prime quattro che vedi",
      blocks: [
        {
          type: "p",
          text: "Il gruppo più ovvio è spesso una trappola. Chi crea i puzzle mette nello schema cinque o sei parole adatte alla categoria più facile, così una di loro ruba il posto a un gruppo più difficile. Prima di inviare, **elenca tutte le parole che potrebbero stare** nel gruppo che hai notato. Se sono esattamente quattro, vai tranquillo. Se sono cinque, continua a pensare.",
        },
      ],
    },
    {
      heading: "2. Parti dalla parola con una sola casa",
      blocks: [
        {
          type: "p",
          text: "Cerca la parola fuori posto: quella che all'inizio non sembra c'entrare con **niente**, o con una cosa soltanto. Di solito fa parte del gruppo arancione o viola. Chiediti che cosa potrebbe mai avere in comune con altre tre parole dello schema: spesso il gruppo salta fuori da solo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["PIANOFORTE", "ECO", "SEGA", "CAPPOTTO", "MAPPA", "CERNIERA", "ASSEGNO", "INGRANAGGIO", "ARCO", "PORTATILE", "PALLA", "PETTINE", "GOCCIA", "CANGURO", "SERRATURA", "FORESTA"],
            picked: ["CERNIERA"],
            mistakes: 0,
          },
          alt: "Uno schema 4 per 4: PIANOFORTE, ECO, SEGA, CAPPOTTO, MAPPA, CERNIERA, ASSEGNO, INGRANAGGIO, ARCO, PORTATILE, PALLA, PETTINE, GOCCIA, CANGURO, SERRATURA, FORESTA. CERNIERA è selezionata in verde lime.",
          caption: "CERNIERA non c'entra con quasi niente... se non con le cose che hanno i denti. Cercane altre tre: SEGA, INGRANAGGIO, PETTINE.",
        },
      ],
    },
    {
      heading: "3. Conta i candidati",
      blocks: [
        {
          type: "p",
          text: "Quando un gruppo ha più di quattro candidati, quelli in più appartengono a un altro gruppo. Nello schema qui sopra, PIOGGIA si può mettere davanti a ARCO (arcobaleno non c'è, ma «ARCO» di pioggia sì), CAPPOTTO, GOCCIA, FORESTA **e** ASSEGNO: cinque candidati per un gruppo da quattro. Quindi uno è una falsa pista.",
        },
        {
          type: "p",
          text: "Quale? Guarda cosa resta dopo le cose con la **chiave** (PIANOFORTE, MAPPA, PORTATILE, SERRATURA) e quelle con i **denti** (CERNIERA, SEGA, INGRANAGGIO, PETTINE): PALLA, ECO e CANGURO, che tutti **rimbalzano**, hanno bisogno di una quarta parola. Anche un assegno (ASSEGNO) può rimbalzare, quindi ASSEGNO va lì, e il gruppo della pioggia è ARCO, CAPPOTTO, GOCCIA e FORESTA. Capire quali parole sono di troppo in ogni gruppo è il cuore degli schemi difficili.",
        },
        {
          type: "tip",
          text: "Quando lo schema è difficile, scrivi i candidati. Vedere cinque parole sotto lo stesso titolo rende subito evidente la falsa pista.",
        },
      ],
    },
    {
      heading: "4. Prova uno spazio vuoto prima e dopo",
      blocks: [
        {
          type: "p",
          text: "I gruppi da completare (arancioni su GameLake) sono quelli che la gente sbaglia di più. Pronuncia ogni parola con una parola comune davanti o dietro: PORTA___, ___FERRO, CAPO___, PARA___, ___LUNA, ___MARE. Se all'improvviso tre o quattro parole formano parole composte, l'hai trovato.",
        },
        {
          type: "table",
          head: ["Prova...", "Parole che potrebbero andare"],
          rows: [
            ["PORTA___", "FOGLIO, FINESTRA, CENERE, MONETE, CHIAVI, BAGAGLI"],
            ["PARA___", "FULMINE, CADUTE, SOLE, PIOGGIA, URTI, VENTO"],
            ["___LUNA", "MEZZA, MIELE, PIENA, NUOVA, CLAIR DI"],
            ["CAPO___", "LAVORO, STAZIONE, LINEA, GIRO, CLASSE"],
          ],
          caption: "Spazi vuoti comuni da provare negli schemi in italiano.",
        },
      ],
    },
    {
      heading: "5. Cerca dentro le parole lunghe",
      blocks: [
        {
          type: "p",
          text: "Il gruppo viola di solito è un gioco di parole: una parola nascosta, un suono, un trucco di ortografia. Le parole lunghe che non c'entrano con niente sono l'indizio migliore. Leggile piano e cerca parole più piccole nascoste dentro: **GATTO**pardo, **ORSO**la, s**CANE**stro, **PESCE**cane nascondono tutti animali. Altri giochi di parole usano parole che si leggono uguali al contrario (OSSO, ANNA, RADAR) oppure parole che nascondono una nota o un numero.",
        },
      ],
    },
    {
      heading: "6. Risolvi per ultimo il gruppo facile, non per primo",
      blocks: [
        {
          type: "p",
          text: "Sembra al contrario, ma la categoria più facile è quella che ha più probabilità di contenere una falsa pista. Se riesci a trovare prima il gruppo più difficile, quello facile si sistema da solo alla fine, perché resteranno solo quattro parole. Quando hai dubbi, risolvi il gruppo che ha **esattamente quattro** candidati chiari, di qualunque colore sia.",
        },
      ],
    },
    {
      heading: "7. Usa bene «ne manca una»",
      blocks: [
        {
          type: "p",
          text: "«Ne manca una» ti dice che tre delle tue quattro parole sono giuste. Non scambiare parole a caso: pensa quale delle tue quattro potrebbe stare anche in un altro gruppo e quale parola non usata potrebbe sostituirla. Un solo cambio ragionato vale più di tre alla cieca.",
        },
      ],
    },
    {
      heading: "8. Rimescola e guarda di nuovo",
      blocks: [
        {
          type: "p",
          text: "Il nostro occhio raggruppa le parole che stanno vicine. **Rimescola** le mette in posti nuovi e spezza i falsi schemi. Se sei ancora bloccato, **Insegnami** fa dire a Hops quale è il gruppo più facile rimasto e ti dà una delle sue parole, senza risolvere lo schema al posto tuo.",
        },
        {
          type: "p",
          text: "Sei alle prime armi? Parti da [come si gioca a Gruppi di parole](/it/guide/come-si-gioca-a-gruppi-di-parole/), oppure [gioca subito uno schema](/it/giochi/gruppi-di-parole/). Ogni giorno c'è un nuovo schema giornaliero.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia per i giochi di connessioni tra parole?",
      "Trova una parola che sta in un solo gruppo e parti da lì, conta quante parole stanno in ogni gruppo e cerca i gruppi da completare e quelli con parole nascoste prima di inviare quello ovvio.",
    ],
    [
      "Come si riconosce una falsa pista?",
      "Se cinque o più parole stanno in un gruppo, una appartiene altrove. Trova il gruppo che ne ha bisogno e la parola di troppo diventa chiara.",
    ],
    [
      "Qual è il gruppo più difficile?",
      "Di solito quello dei giochi di parole (viola su GameLake): parole nascoste, suoni simili e altri trucchi. Poi vengono i gruppi da completare (arancioni).",
    ],
    [
      "Conviene tirare a indovinare quando non sei sicuro?",
      "Solo dopo aver ristretto le possibilità. Hai quattro errori, quindi un tentativo che ti insegna qualcosa (come «ne manca una») può valere la pena, ma i tentativi a caso finiscono in fretta.",
    ],
  ],
  related: ["how-to-play-word-groups", "how-to-unscramble-words", "5-letter-word-game-strategy", "best-starting-words"],
};

export default article;
