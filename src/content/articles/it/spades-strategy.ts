import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-strategy",
  slug: "strategia-picche",
  game: "spades",
  title: "Strategia a Spades: come dichiarare e vincere più mani",
  seoTitle: "Strategia a Spades: come dichiarare e vincere | GameLake",
  description:
    "Strategia a Spades che funziona: come contare le prese e dichiarare, quando puntare Nil, come coprire il Nil del compagno, evitare i bags e battere gli avversari.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per dichiarare bene a Spades, **conta le prese sicure**: Assi, Re con almeno un'altra carta del seme e picche alte; poi aggiungi circa una presa per un seme lungo di picche o per una chiamata a vuoto che puoi tagliare con la briscola. **Meglio dichiarare un po' meno che troppo**: andare sotto costa 10 punti a presa, mentre una presa in più costa solo un bag. Durante il gioco, **fai prima le prese che hai dichiarato, poi smetti di vincerne**, e collabora col compagno per far fallire gli avversari quando dichiarano alto.",
  sections: [
    {
      heading: "Contare le prese prima di dichiarare",
      blocks: [
        {
          type: "p",
          text: "Un buon Spades parte da un conteggio onesto. Passa in rassegna la mano seme per seme e assegnati una presa per ogni carta che quasi certamente vince:",
        },
        {
          type: "table",
          head: ["Combinazione", "Prese", "Perché"],
          rows: [
            ["Asso (non di picche)", "1", "Vince il primo giro del seme, a meno che qualcuno sia a vuoto e lo tagli"],
            ["Re con almeno 1 altra carta", "½ – 1", "Vince se l'Asso è già uscito o viene giocato prima"],
            ["Re secco (solo)", "0 – ½", "Si fa catturare facilmente dall'Asso"],
            ["Donna con almeno 2 altre carte", "½", "Solo dopo che sono usciti Asso e Re"],
            ["Asso / Re di picche", "1 ciascuno", "Le picche non si possono tagliare"],
            ["Ogni picche oltre la 4ª", "circa 1", "Le picche lunghe vincono alla fine, quando gli altri semi si esauriscono"],
            ["Chiamata a vuoto (nessuna carta) in un seme", "circa 1", "Se hai una picche da giocare quando quel seme viene aperto"],
          ],
          caption: "Un conteggio di massima delle prese. Somma le metà, poi arrotonda per difetto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["Ks", "Js", "9s", "7s", "5s", "3s", "Ad", "Kd", "4d", "Qh", "8h", "6h", "2h"],
            ring: ["Ks", "Ad", "Kd"],
            warn: ["Qh"],
          },
          alt: "La tua mano: Re, Fante, 9, 7, 5 e 3 di picche, Asso, Re e 4 di quadri, Donna, 8, 6 e 2 di cuori, nessuna carta di fiori. Il Re di picche e l'Asso e il Re di quadri sono cerchiati di verde; la Donna di cuori è cerchiata di arancione.",
          caption: "Asso e Re di quadri (2), Re di picche (1), sei picche senza fiori da rispondere (circa 1–2 in più). Dichiarare 4 è sicuro; la Donna di cuori probabilmente non vincerà.",
        },
        {
          type: "tip",
          text: "Non contare due volte le stesse picche. Se conti il vuoto a fiori come una presa, quella briscola deve venire da qualche parte: sei picche possono coprire un vuoto e vincere comunque le prese di lunghezza, due picche no.",
        },
      ],
    },
    {
      heading: "Dichiarare insieme al compagno",
      blocks: [
        {
          type: "p",
          text: "La tua dichiarazione e quella del compagno si sommano, quindi ascolta prima di parlare. Se il compagno ha già dichiarato 5 e tu hai una mano al limite, la scelta sicura è il numero più basso: alla vostra squadra servono solo abbastanza prese in due. Se gli avversari hanno dichiarato alto, di prese ne restano meno da spartire e le tue prese incerte (Donne, Re scoperti) hanno meno probabilità di vincere.",
        },
        {
          type: "ul",
          items: [
            "Le quattro dichiarazioni di solito sommano 10–12. Se arrivano a 13 o più, qualcuno andrà sotto: gioca con attenzione.",
            "Se sommano 9 o meno, ci sono molte prese libere e i **bags** sono in arrivo. Preparati a cedere prese.",
            "Dichiarare per ultimo è un vantaggio: conosci il conteggio di tutti e puoi aggiustare la tua puntata.",
          ],
        },
      ],
    },
    {
      heading: "Quando puntare Nil",
      blocks: [
        {
          type: "p",
          text: "Un Nil (+100 o −100) vale quanto un contratto da 10 prese, quindi è un'ottima dichiarazione con le carte giuste. Cerca:",
        },
        {
          type: "ul",
          items: [
            "**Nessun Asso e nessun Re**, e nessuna Donna di picche senza picche piccole che la proteggano.",
            "**Poche picche**, e tutte basse (2, 3, 4). Le picche alte verrebbero costrette a vincere.",
            "**Carte basse nei semi lunghi.** Un seme come 2-4-7-9 ti permette di giocare sotto quasi chiunque.",
            "**Un compagno che sa coprirti**: se il compagno dichiara alto, può vincere le prese che temi.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["3s", "2s", "9d", "6d", "4d", "2d", "Jc", "8c", "5c", "3c", "7h", "5h", "2h"],
            ring: ["3s", "2s", "2d", "3c", "2h"],
            warn: ["Jc"],
          },
          alt: "Una mano da Nil: 3 e 2 di picche, 9, 6, 4 e 2 di quadri, Fante, 8, 5 e 3 di fiori, 7, 5 e 2 di cuori. Le carte basse sono cerchiate di verde; il Fante di fiori è cerchiato di arancione.",
          caption: "Un buon Nil: due picche minuscole, carte basse ovunque. Il Fante di fiori è l'unica preoccupazione, quindi scartalo la prima volta che non puoi rispondere al seme.",
        },
        {
          type: "p",
          text: "Giocando un Nil: **liberati subito delle carte più alte**, la prima volta che non puoi rispondere al seme. A fine mano, quando tutti hanno finito le carte, un Fante rimasto solo è difficilissimo da perdere.",
        },
      ],
    },
    {
      heading: "Coprire il Nil del compagno",
      blocks: [
        {
          type: "p",
          text: "Quando il compagno dichiara Nil, il tuo compito cambia: ora devi proteggerlo oltre a fare la tua dichiarazione. **Gioca alto nelle prese in cui il compagno potrebbe essere costretto a vincere.** Se viene aperto un seme e il compagno gioca dopo di te, metti il tuo Re o il tuo Asso così la sua carta può passare sotto.",
        },
        {
          type: "p",
          text: "Apri nei semi corti del compagno, così può scartare le carte alte pericolose, e se hai un vuoto, taglia presto per prenderti tu le prese. Gli avversari cercheranno di **far saltare il Nil** aprendo con carte basse sotto cui il compagno non riesce a passare.",
        },
      ],
    },
    {
      heading: "Evitare i bags",
      blocks: [
        {
          type: "p",
          text: "Ogni 10 bags costano 100 punti, cioè il lavoro di un'intera mano. Quando il contratto è al sicuro, **smetti di vincere**: gioca la carta più bassa di ogni seme e scarta le carte alte quando non puoi rispondere. Conta le prese mentre giochi: se la vostra squadra ha fatto le sue 7 e restano tre prese, ogni presa in più è un bag.",
        },
        {
          type: "tip",
          text: "Verso la fine di una partita equilibrata, i bags possono diventare un'arma. Se gli avversari sono a 7 o 8 bags, lasciare che vincano prese extra innocue può spingerli oltre 10 e costargli 100 punti.",
        },
      ],
    },
    {
      heading: "Far fallire gli avversari",
      blocks: [
        {
          type: "p",
          text: "Quando gli avversari dichiarano in modo aggressivo, farli andare sotto (−10 per ogni presa dichiarata) può valere più del tuo contratto. Segnali che si può fare: le loro dichiarazioni sommano 7 o più e tu hai carte di blocco nei loro semi lunghi.",
        },
        {
          type: "ul",
          items: [
            "**Tieni le picche alte** per tagliare le loro prese vincenti invece di giocarle subito.",
            "**Apri nel seme in cui sono corti** solo quando vuoi che sprechino le briscole.",
            "**Vinci la presa con la carta più economica** che basta, così il compagno conserva le carte alte per dopo.",
            "Se stai per andare sotto anche tu, assicurati almeno che vadano sotto pure loro.",
          ],
        },
      ],
    },
    {
      heading: "Abitudini di gioco che fanno vincere prese",
      blocks: [
        {
          type: "ul",
          items: [
            "**Secondo di mano basso, terzo di mano alto.** Se giochi per secondo, tieni indietro la carta alta; se giochi per terzo, gioca alto per battere chi ha aperto o per costringere a uscire una carta più alta.",
            "**Non giocare sopra la presa vincente del compagno.** Se l'Asso di Hops sta già vincendo, gioca basso e salva il tuo Re.",
            "**Apri dalla forza**, incassando gli Assi presto prima che qualcuno finisca il seme e li tagli.",
            "**Ricordati delle picche.** Sono 13. Dopo aver contato quelle uscite, saprai quando la tua ultima picche è la più alta.",
          ],
        },
        {
          type: "p",
          text: "Allenati contro Hops in [Spades su GameLake](/it/giochi/spades/): premi **Insegnami** e ti suggerirà una dichiarazione o una carta spiegandoti perché. Per le regole o il punteggio, leggi [come si gioca a Spades](/it/guide/regole-spades/) e [il punteggio di Spades spiegato](/it/guide/punteggio-picche/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si capisce cosa dichiarare a Spades?",
      "Conta le carte che quasi certamente vincono: Assi, Re protetti, picche alte, più circa una presa per un seme lungo di picche o per un seme che puoi tagliare. Poi arrotonda per difetto.",
    ],
    [
      "A Spades è meglio dichiarare troppo o troppo poco?",
      "Meglio un po' meno. Mancare la dichiarazione costa 10 punti per ogni presa dichiarata, mentre una presa in più costa solo un bag.",
    ],
    [
      "Quando conviene puntare Nil a Spades?",
      "Quando non hai Assi né Re, hai al massimo due o tre picche basse e carte basse nei semi lunghi. Un compagno con una mano forte che può coprirti rende tutto più sicuro.",
    ],
    [
      "Come si evitano i bags a Spades?",
      "Dichiara con precisione e, una volta fatto il contratto, gioca le carte più basse e scarta quelle alte, così le prese restanti vanno agli avversari.",
    ],
    [
      "A Spades conviene aprire di picche?",
      "Una volta rotte, aprire di picche è utile quando la tua squadra ne ha la maggior parte: tolgono le briscole agli avversari e i vostri semi laterali vincono.",
    ],
  ],
  related: ["how-to-play-spades", "spades-scoring", "hearts-strategy", "shooting-the-moon-hearts"],
};

export default article;
