import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "play-rooftop-scramble-with-friends",
  "slug": "rooftop-scramble-con-gli-amici",
  "game": "rooftop",
  "title": "Come giocare a Rooftop Scramble con gli amici online",
  "seoTitle": "Gioca a Rooftop Scramble con gli amici online | GameLake",
  "description": "Come sfidare gli amici in Rooftop Scramble: crea un gruppo, condividi link o codice, scegli posti e squadre, gioca in Coppie e scopri cosa fa Hops.",
  "answer": "Per giocare a [Rooftop Scramble](/it/giochi/rooftop-scramble/) con gli amici, apri il gioco e tocca **Gioca con gli amici**, poi **Invita** per condividere il link (o detta il codice del gruppo di 6 caratteri). Chi apre il link tocca un posto e l'host preme **Inizia la gara**. Fino a 8 persone per gruppo, in Coppie due posti vicini sono una squadra e Hops corre nei posti liberi. È gratis, senza download e senza account.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Crea un gruppo, passo per passo",
      "blocks": [
        {
          "type": "p",
          "text": "Una persona fa da host. Apri [Rooftop Scramble](/it/giochi/rooftop-scramble/) su telefono o computer e:"
        },
        {
          "type": "ol",
          "items": [
            "Tocca **Gioca con gli amici** (sul telefono è il pulsante **Amici** accanto a Gioca).",
            "Tocca **Invita** per mandare il link in una chat, oppure tocca il codice in alto per copiarlo.",
            "I tuoi amici aprono il link, oppure toccano **Hai un codice del gruppo? Entra** e scrivono il codice.",
            "Ognuno tocca un **+** sul tetto per scegliere il posto.",
            "L'host sceglie **Coppie** o **Singolo** e preme **Inizia la gara** quando ci sono almeno due persone."
          ]
        },
        {
          "type": "tip",
          "text": "Siete nella stessa stanza? Leggete il codice ad alta voce: sono sei lettere e numeri in due gruppi da tre."
        }
      ]
    },
    {
      "heading": "2. Posti, squadre e Hops",
      "blocks": [
        {
          "type": "p",
          "text": "Un gruppo ha 8 posti sul tetto. Quelli senza una persona li corre Hops, quindi la gara è sempre piena anche se siete solo in due."
        },
        {
          "type": "ul",
          "items": [
            "**Qualsiasi posto:** tocca un **+** libero per spostarti lì. La tua etichetta col nome ti segue.",
            "**Squadre in Coppie:** due posti vicini formano una squadra, indicata da Squadra 1 a 4 sotto i loro piedi.",
            "**Mescola:** l'host può toccare **Mescola** per ridistribuire tutti in posti e squadre nuove.",
            "**Chi esce:** se qualcuno esce a metà gara, Hops prende il suo corridore e la gara continua."
          ]
        }
      ]
    },
    {
      "heading": "3. Coppie: corri in squadra da due",
      "blocks": [
        {
          "type": "p",
          "text": "In Coppie tu e il tuo compagno vincete insieme: la squadra resta in gara finché uno dei due corre ancora. Vi attraversate, le tue spinte non lo colpiscono mai e potete lanciarvi in avanti con Q."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 36,
            "runners": [
              {
                "lane": -1,
                "d": 22,
                "tone": "mate",
                "label": "Compagno"
              },
              {
                "lane": -1,
                "d": 16,
                "tone": "you",
                "label": "Tu"
              },
              {
                "lane": 1,
                "d": 27,
                "tone": "rival"
              },
              {
                "lane": 1,
                "d": 9,
                "tone": "rival"
              }
            ],
            "arrows": [
              {
                "from": [
                  -1,
                  25
                ],
                "to": [
                  -1,
                  34
                ],
                "tone": "mate"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 4,
                "text": "In Coppie, restate uniti"
              }
            ]
          },
          "alt": "Due squadre su un tetto. Il tuo compagno corre subito davanti a te nella corsia sinistra, con una freccia che mostra un lancio in avanti; due rivali corrono nella corsia destra.",
          "caption": "Resta vicino al compagno: subito dietro di lui, Q lo lancia avanti."
        },
        {
          "type": "ul",
          "items": [
            "Correte nella stessa corsia per avere sempre un lancio pronto.",
            "Con lo stormo vicino, lancia quello più indietro.",
            "Dai al compagno i potenziamenti in più con R, e passagli attraverso per liberarlo se resta intrappolato."
          ]
        }
      ]
    },
    {
      "heading": "4. I round",
      "blocks": [
        {
          "type": "p",
          "text": "Un round finisce quando resta un solo corridore (o una squadra). Tutti vedono i risultati e toccano **Torna al gruppo**. L'host preme **Prossimo round** per continuare e tra un round e l'altro può passare da Coppie a Singolo."
        },
        {
          "type": "ul",
          "items": [
            "Solo l'host può iniziare un round; gli altri vedono chi stanno aspettando.",
            "Tra un round e l'altro possono entrare nuovi amici con lo stesso link o codice.",
            "Il colore della tua felpa in Look è il colore con cui ti vedono gli amici."
          ]
        }
      ]
    },
    {
      "heading": "5. Se qualcosa non va",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Vedi…",
            "Cosa fare"
          ],
          "rows": [
            [
              "«Quel gruppo è pieno o sta già giocando.»",
              "Gli 8 posti sono occupati o c'è un round in corso. Aspetta la fine del round o chiedi all'host di fare spazio."
            ],
            [
              "«Quel gruppo è finito.»",
              "L'host è uscito. Crea un nuovo gruppo e condividi il nuovo link."
            ],
            [
              "«Il gioco online non è disponibile ora.»",
              "La connessione è caduta o il server del gioco non risponde. Controlla internet e riprova; intanto puoi correre da solo contro Hops."
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Pronti a correre",
      "blocks": [
        {
          "type": "p",
          "text": "Raduna gli amici e [gioca a Rooftop Scramble](/it/giochi/rooftop-scramble/). Sei nuovo? Leggi prima [come giocare a Rooftop Scramble](/it/guide/come-giocare-a-rooftop-scramble/), poi i [consigli per la gara di parkour](/it/guide/consigli-gara-di-parkour/) per vincere."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante persone possono giocare insieme a Rooftop Scramble?",
      "Fino a 8 in un gruppo online. Hops corre nei posti liberi, quindi potete iniziare anche in due."
    ],
    [
      "I miei amici hanno bisogno di un account o di un'app?",
      "No. Aprono il link nel browser del telefono o del computer e toccano un posto. Niente download, niente account."
    ],
    [
      "Come funzionano le squadre?",
      "In Coppie, due posti vicini formano una squadra da due. L'host può toccare Mescola per cambiare le squadre."
    ],
    [
      "Si può giocare sullo stesso dispositivo?",
      "Rooftop Scramble si gioca online, una persona per telefono o computer. Potete stare tutti nella stessa stanza, ognuno col proprio dispositivo."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "how-to-play-rooftop-scramble",
    "play-chess-online-with-friends"
  ]
};

export default article;
