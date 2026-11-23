import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "regole-linee-di-colori",
  game: "colorlines",
  title: "Linee di Colori: regole, punti e consigli",
  seoTitle: "Linee di Colori: regole del gioco | GameLake",
  description: "Come si gioca a Linee di Colori (Color Lines): spostare le palline su percorsi liberi, allinearne cinque di un colore, le tre nuove, i punti e la sfida.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "In Linee di Colori sposti **una pallina per turno** in qualsiasi casella libera che possa raggiungere passando per **caselle vuote** (su, giù, a sinistra o a destra). Allinea **cinque o più palline di un colore** in una riga, una colonna o una diagonale: **spariscono e fanno punti**. Una mossa che non allinea niente fa entrare **tre palline nuove**, e la partita finisce quando la scacchiera 9 × 9 è **piena**.",
  sections: [
    {
      "heading": "La scacchiera e le palline",
      "blocks": [
        {
          "type": "p",
          "text": "Si gioca su una scacchiera di 9 × 9 caselle con qualche pallina di vetro sparsa. Altre tre aspettano nella riga Le prossime tre: vedi sempre quali colori arrivano dopo la tua mossa. Facile si gioca con cinque colori, Normale con sei e Difficile con sette; meno colori rendono più facile chiudere le linee."
        },
        {
          "type": "ul",
          "items": [
            "Tocca una pallina per sollevarla, poi una casella vuota. La pallina ci rotola per il percorso più breve.",
            "Si muove solo se **un percorso di caselle vuote** collega le due. Le palline non saltano mai sopra le altre e non vanno in diagonale.",
            "[Gioca a Linee di Colori](/it/giochi/linee-di-colori/) gratis, senza download."
          ]
        }
      ]
    },
    {
      "heading": "Fare linee e punti",
      "blocks": [
        {
          "type": "p",
          "text": "Cinque o più palline di un colore in linea retta spariscono insieme: in orizzontale, in verticale o su una delle due diagonali. Una mossa che fa linea non porta palline nuove, quindi una bella serie di linee tiene libera la scacchiera."
        },
        {
          "type": "ul",
          "items": [
            "Cinque palline: **10 punti**. Sei: 12. Sette: 16. Otto: 22. Nove: 30.",
            "Una **croce** (due linee che passano per la stessa pallina) toglie tutte le palline di entrambe e conta come una grande mossa.",
            "Se le palline nuove cadono formando una linea di cinque, sparisce anche quella e conta per te."
          ]
        }
      ]
    },
    {
      "heading": "Consigli",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Tieni libero il centro.** Una pallina al centro arriva quasi ovunque; quelle ammassate negli angoli restano bloccate.",
            "**Prepara più linee insieme.** Due o tre linee a cui mancano una o due palline danno alle palline nuove buone probabilità di aiutarti.",
            "**Leggi Le prossime tre.** Se arriva un colore che stai raccogliendo, lasciagli spazio accanto alla linea.",
            "**Non chiuderti i percorsi.** Prima di muovere controlla che le palline che ti serviranno possano ancora uscire.",
            "**Chiedi a Hops.** Tocca la sua faccia per una buona mossa (la partita diventa allenamento e resta fuori dalle classifiche)."
          ]
        }
      ]
    },
    {
      "heading": "La scacchiera del giorno e la sfida",
      "blocks": [
        {
          "type": "p",
          "text": "La scacchiera del giorno è uguale per tutti ogni giorno, al livello Normale, e hai un solo tentativo. Nella sfida tu e un amico avete lo stesso seme, quindi le stesse palline arrivano negli stessi posti. Ognuno gioca 75 mosse e vince il punteggio più alto. Manda il link o usa la partita veloce."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["Una pallina può muoversi in diagonale?", "No. Una pallina passa per caselle vuote verso l'alto, il basso, sinistra o destra. Le linee che spariscono invece possono essere diagonali."], ["Le palline nuove sono messe per renderti la vita difficile?", "No. Cadono su caselle vuote a caso, secondo il seme della partita. Non guardano mai come giochi."], ["Linee di Colori è gratis?", "Sì. È gratis su telefono e computer, senza account e senza download."], ["Qual è un buon punteggio?", "Al Normale qualche centinaio di punti è una buona partita; supera 700 per tre stelle. Facile e Difficile hanno soglie proprie."]],
};

export default article;
