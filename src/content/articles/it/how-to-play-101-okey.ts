import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "come-si-gioca-a-101-okey",
  game: "okey101",
  title: "Come si gioca a 101 Okey: regole, apertura e punti",
  seoTitle: "Come si gioca a 101 Okey: regole e punti | GameLake",
  description: "Regole del 101 Okey: le 106 tessere e l'okey, pescare e scartare, scale, tris e coppie, aprire con 101 punti, attaccare al tavolo, penalità e punteggio.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Il 101 Okey è un gioco turco con le tessere per **quattro giocatori** e **106 tessere**. Ognuno riceve **21 tessere** (chi inizia 22). Al tuo turno **peschi**, cali combinazioni sul tavolo se puoi e **scarti una tessera**. **Apri** calando in un turno scale e tris da **almeno 101 punti**, o **cinque coppie**; poi puoi attaccare a qualsiasi combinazione sul tavolo. Chi cala tutto per primo vince la mano, e vince la partita il **totale più basso**.",
  sections: [
    {
      heading: "Le tessere e l'okey",
      blocks: [
        {
          type: "p",
          text: "Si gioca con un normale set di Okey: **106 tessere**, da **1 a 13** in rosso, giallo, blu e nero, **due per tipo**, e **due falsi jolly**. Una tessera viene girata come **indicatore**; la successiva dello stesso colore è l'**okey**, e le sue due copie sono jolly. I falsi jolly valgono come la tessera dell'okey.",
        },
        {
          type: "ul",
          items: [
            "Chi inizia riceve **22 tessere**, gli altri **21**; al centro ne restano una ventina.",
            "Si gira verso destra. Chi inizia cala (se può) e scarta senza pescare.",
            "[Gioca a 101 Okey](/it/giochi/101-okey/) gratis online, da solo o in coppia.",
          ],
        },
      ],
    },
    {
      heading: "Un turno",
      blocks: [
        {
          type: "p",
          text: "Ogni turno ha tre passi: pescare una tessera, calare se vuoi e puoi, e scartare una tessera al giocatore a destra.",
        },
        {
          type: "ul",
          items: [
            "**Pesca** dal centro, o prendi la tessera appena scartata dal giocatore a sinistra, solo se **la usi sul tavolo in quel turno**.",
            "**Cala** combinazioni o attacca al tavolo (dopo l'apertura).",
            "**Scarta** una tessera. Ogni turno finisce con uno scarto.",
          ],
        },
      ],
    },
    {
      heading: "Scale, tris e coppie",
      blocks: [
        {
          type: "ul",
          items: [
            "Una **scala**: almeno tre tessere di fila dello stesso colore, come rosso 4-5-6-7. L'**1 vale solo in basso**: 12-13-1 non conta.",
            "Un **tris**: tre o quattro tessere dello stesso numero in colori diversi.",
            "Una **coppia**: due tessere uguali, che contano solo se apri a coppie.",
            "Un jolly può occupare qualsiasi posto in una scala o in un tris.",
          ],
        },
      ],
    },
    {
      heading: "Aprire con 101",
      blocks: [
        {
          type: "p",
          text: "Prima di toccare il tavolo devi **aprire**: in un turno cala scale e tris i cui numeri sommano **101 o più** (il jolly vale la tessera che sostituisce), oppure **cinque coppie**, e allora giochi a coppie tutta la mano.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Scala · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Tris · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Scala · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "Un'apertura di tre combinazioni: rosso 10-11-12-13 (46 punti), un tris di 12 nero, blu e giallo (36) e blu 7, l'okey e blu 9, con l'okey al posto del blu 8 (24). In tutto 106 punti.",
          caption: "Tre combinazioni da 106 punti: bastano per aprire. L'okey (qui il giallo 13) sostituisce il blu 8.",
        },
        {
          type: "ul",
          items: [
            "I punti sono i numeri sulle tessere: un tris di 13 vale 39, la scala 1-2-3 solo 6.",
            "Se cali **tutte le tessere tranne una** in un solo turno, puoi aprire anche sotto 101. Chiudere così (elden) vale doppio.",
            "Nel gioco tocca le tessere e Cala per metterle nel vassoio; tocca Apri quando segna 101.",
          ],
        },
      ],
    },
    {
      heading: "Dopo l'apertura",
      blocks: [
        {
          type: "ul",
          items: [
            "Cala altre combinazioni del tuo tipo nei turni seguenti.",
            "**Attacca** tessere a qualsiasi scala o tris sul tavolo, tuoi o altrui.",
            "Alle coppie non si attacca, e un jolly sul tavolo resta dov'è.",
            "Tieni una tessera da scartare: chiudi calando tutto tranne una e scartando l'ultima.",
          ],
        },
      ],
    },
    {
      heading: "Penalità e punteggio",
      blocks: [
        {
          type: "p",
          text: "Si conta come nel golf: **meno è meglio**. Ogni mano si somma al totale e vince il totale più basso.",
        },
        {
          type: "ul",
          items: [
            "Chi vince la mano segna **−101**.",
            "Gli altri segnano **i numeri rimasti in mano**; un jolly avanzato vale **101**. Chi **non ha aperto** segna **202**.",
            "Chiudere scartando l'**okey**, o dopo un'apertura a **coppie**, raddoppia tutto (entrambe: quattro volte).",
            "**Elden** (tutto in un turno): −202 al vincitore, 404 agli altri.",
            "**Penalità di 101**: scartare un jolly o una tessera che si attacca al tavolo.",
            "Se il centro finisce, nessuno vince la mano: ognuno segna ciò che ha, 202 chi non ha aperto.",
          ],
        },
      ],
    },
    {
      heading: "In coppia (eşli)",
      blocks: [
        {
          type: "p",
          text: "In coppia, chi siede di fronte fa squadra: tu e Pip contro Hops e Shelly. Ognuno segna come al solito, il compagno di chi chiude segna **0** in quella mano e vince la squadra con il totale più basso.",
        },
      ],
    },
    {
      heading: "Consigli",
      blocks: [
        {
          type: "ul",
          items: [
            "**Conta prima di aprire**: ordina il leggio in combinazioni e somma.",
            "**Le tessere alte aprono prima**, ma costano di più se ti restano.",
            "**Tieni l'okey** per l'apertura e non scartarlo mai: sono 101 punti.",
            "**Guarda il tavolo prima di scartare**: una tessera che si attacca è un regalo da 101.",
            "**Le coppie sono una scommessa**: aprono in fretta, ma ciò che resta conta doppio.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["Quante tessere si ricevono nel 101 Okey?", "21 a testa, 22 a chi inizia, che cala se può e scarta senza pescare."],
    ["Si può aprire con meno di 101 punti?", "Solo calando tutte le tessere tranne una nello stesso turno e chiudendo (elden). Altrimenti servono 101 punti o cinque coppie."],
    ["Posso prendere la tessera scartata dal vicino?", "Sì, quella appena scartata dal giocatore a sinistra, ma solo se la usi sul tavolo nello stesso turno."],
    ["Il 101 è uguale all'Okey?", "No. Nell'Okey classico chiudi con 14 tessere ordinate sul leggio senza calare nulla. Nel 101 apri sul tavolo, attacchi alle combinazioni e conti ciò che resta."],
  ],
};

export default article;
