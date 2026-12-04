import type { HubText } from "../types";

/** solitaire hub, it (1024 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Spider, FreeCell e qualcuno veloce per una pausa breve. Una smazzata nuova ogni giorno.",
  "chips": [
    "Tutti",
    "Classici",
    "Partite lunghe",
    "Partite veloci",
    "Smazzata del giorno"
  ],
  "card": {
    "h2": "Le smazzate di oggi",
    "sub": "Oggi le stesse carte per tutti. Giocale tutte per allungare la tua serie",
    "clock": "Nuove smazzate tra"
  },
  "special": [
    {
      "h2": "Scegli la difficoltà",
      "items": [
        {
          "name": "Solitario, una carta",
          "line": "Facile, una carta alla volta"
        },
        {
          "name": "Solitario, tre carte",
          "line": "Come una volta"
        },
        {
          "name": "Spider, 1 seme",
          "line": "Per cominciare con calma"
        },
        {
          "name": "Spider, 2 semi",
          "line": "Dove si ferma quasi tutti"
        },
        {
          "name": "Spider, 4 semi",
          "line": "La vera prova"
        },
        {
          "name": "FreeCell",
          "line": "Quasi ogni smazzata si vince"
        }
      ]
    }
  ],
  "moreH2": "Altro per chi ama le carte",
  "guidesH2": "Guide al solitario"
},
  md: `# Giochi di solitario gratis online

Il solitario è il gioco di carte che fai da solo, e non ce n'è uno solo. Qui ci sono tutti i nostri: il classico Klondike che conoscono tutti, lo Spider per quando hai tempo, il FreeCell per quando hai voglia di pensare e qualcuno veloce per una pausa breve. Sono gratis, non c'è niente da scaricare e funzionano nel browser del telefono o del computer.

## Klondike, il classico

Quando quasi tutti dicono solitario intendono il Klondike, ed è il nostro [[solitaire]]. Hai sette colonne, con la prima carta di ognuna scoperta e le altre coperte. Scendi alternando i colori, rossa su nera su rossa, e sposti intere scale da una colonna all'altra. Ogni asso sale sulle basi, e lì costruisci ogni seme dall'asso al re. Quando tutte le 52 carte sono a casa, hai vinto.

A Facile giri il mazzo una carta alla volta. A Medio e Difficile ne escono tre alla volta, come una volta, e così il mazzo è più difficile da smaltire. Se hai imparato così, c'è una pagina che si apre direttamente sul [solitario a tre carte](#solitaire-turn-3).

## Solitario Spider, quello lungo

[[spider]] si gioca con due mazzi e dieci colonne. Invece di mandare le carte sulle basi una alla volta, costruisci un intero seme in una colonna, dal re all'asso, e quello se ne va da solo dal tavolo. Fallo otto volte e hai vinto.

Quanto è difficile dipende dai semi. Lo [Spider a 1 seme](#spider-1-suit) è una partita tranquilla in cui qualsiasi carta va su qualsiasi carta di un punto più alta. Con due semi, il livello Medio, si ferma quasi tutti. E lo [Spider a 4 semi](#spider-4-suits) è la vera prova: può durare un'ora e ti servirà ogni colonna vuota che riesci a liberare.

## FreeCell, quello per pensare

[[freecell]] distribuisce tutte le carte scoperte fin dall'inizio, quindi in quello che vedi non c'è fortuna. Hai quattro celle libere dove parcheggiare una carta mentre lavori e quattro basi da costruire. Quasi ogni smazzata si può vincere, e questo lo rende il solitario più giusto che ci sia. Se perdi, è per una mossa tua, e la prossima volta la vedrai arrivare.

## Solitari veloci per una pausa breve

Hai poco tempo? Questi tre durano pochi minuti l'uno.

[[pyramid]] dispone le carte a triangolo. Togli le coppie che fanno 13 (la donna vale 12, il fante 11, il re se ne va da solo) e svuota la piramide fino in fondo.

[[tripeaks]] ha tre picchi di carte. Prendi qualsiasi carta di un punto più alta o più bassa di quella sul pozzo e tieni viva la serie il più a lungo possibile. Sono le serie lunghe a farti vincere.

[[golf]] funziona come TriPeaks, ma le carte sono scoperte in sette colonne da cinque. A Facile il re e l'asso contano come vicini; a Difficile un re ferma la serie di colpo. È breve, e più difficile di quanto sembri.

## Mahjong, la versione con le tessere

[[mahjong]] non è un gioco di carte, ma si gioca da soli e l'idea è la stessa: liberare il tavolo una coppia alla volta. Scegli due tessere libere uguali e spariscono. Una tessera è libera quando non ha niente sopra e uno dei suoi lati è scoperto. Il nostro è dipinto come porcellana bianca e blu.

## Una smazzata nuova ogni giorno

Ogni solitario qui ha la sua smazzata del giorno. A mezzanotte tutti ricevono le stesse carte, così puoi giocare quella di oggi e poi confrontare tempo e mosse con un amico. Gioca ogni giorno e la tua serie cresce. La nostra pagina delle [sfide del giorno](@daily) le raccoglie tutte. Se un giorno salti, la serie non finisce subito: ogni giorno in cui completi tutte le sfide ti regala uno scudo, e lo scudo salva il giorno perso.

## Bloccato? Chiedi a Hops

Quando non vedi più mosse, tocca Hops: ti mostra la migliore e ti spiega perché. È lì per aiutarti a imparare, quindi presto quelle mosse le vedrai da solo. E se sbagli, Annulla torna indietro.

## Da quale solitario cominciare?

- Vuoi solo giocare a carte: [[solitaire]] a Facile.
- Hai mezz'ora e una tazza di tè: [[spider]] a due semi.
- Ti piacciono i giochi che si vincono se ci pensi abbastanza: [[freecell]].
- Cinque minuti in autobus: [[tripeaks]] o [[pyramid]].
- Preferisci le tessere alle carte: [[mahjong]].

## Qualche consiglio

**Klondike:** scopri prima le carte coperte. Una mossa che ne libera una è quasi sempre meglio di una che sposta soltanto le carte.

**Klondike:** non avere fretta di riempire una colonna vuota con una carta qualsiasi. Tienila per un re, meglio se con una scala utile sotto.

**Spider:** costruisci nello stesso seme ogni volta che puoi. Le scale a semi misti sembrano progressi, ma non le puoi spostare tutte insieme.

**FreeCell:** ogni cella libera che occupi rende più difficile la mossa dopo. Pensa qualche mossa avanti prima di parcheggiare una carta.

**TriPeaks:** quando puoi scegliere, prendi la carta che ne scopre una coperta. Più carte scoperte vogliono dire serie più lunghe.

## Le domande più frequenti

**Questi solitari sono gratis?**
Sì. Si giocano tutti gratis e non ti serve un account. Creane uno se vuoi tenere i tuoi tempi migliori e le tue serie su tutti i dispositivi.

**Che differenza c'è tra solitario, Spider e FreeCell?**
Il solitario (Klondike) ha carte nascoste e un solo mazzo. Lo Spider usa due mazzi e costruisci semi interi nelle colonne. Il FreeCell mostra tutte le carte dall'inizio e ti dà quattro celle dove parcheggiarle, quindi è quasi tutto abilità.

**Qual è il solitario più difficile?**
Lo Spider a quattro semi è quello che richiede più tempo per vincere. Il Klondike a tre carte è il più difficile da vincere in assoluto, perché alcune smazzate non hanno proprio soluzione.

**Si può vincere ogni partita di solitario?**
Non tutte quelle del Klondike. Il FreeCell è l'eccezione: quasi ogni smazzata si vince con le mosse giuste.

**Il solitario funziona sul telefono?**
Sì. Tocca una carta per mandarla nel posto migliore, oppure trascinala dove vuoi. Ogni gioco funziona con il dito come con il mouse.`,
};
export default text;
