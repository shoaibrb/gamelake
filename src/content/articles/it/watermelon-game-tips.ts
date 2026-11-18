import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "watermelon-game-tips",
  "slug": "gioco-dell-anguria-trucchi",
  "game": "fruitmerge",
  "title": "Gioco dell'anguria: trucchi per fare l'anguria",
  "seoTitle": "Gioco dell'anguria: trucchi per fare l'anguria | GameLake",
  "description": "Trucchi per il gioco dell'anguria: il frutto più grande in un angolo, una fila dal più grande al più piccolo, mai seppellire i frutti piccoli.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Per fare l'anguria **tieni il frutto più grande in un angolo in basso**, metti gli altri accanto **dal più grande al più piccolo** e **non lasciare mai cadere un frutto piccolo dove uno grande lo coprirà**. Guarda il frutto **Prossimo** e lascia cadere ogni frutto **sul suo gemello** o nel buco più basso, così le fusioni avvengono lungo la tua fila e non in cima alla cassetta.",
  "sections": [
    {
      "heading": "Come funziona il gioco dell'anguria",
      "blocks": [
        {
          "type": "p",
          "text": "Lasci cadere frutta in una cassetta. Quando due frutti uguali si toccano si fondono nel frutto più grande successivo, che a sua volta può fondersi. Lo scopo è il frutto più grande, l'**anguria**. La partita finisce quando la frutta resta sopra la linea rossa per 2 secondi."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Undici frutti in fila dal più piccolo al più grande: ciliegia, fragola, uva, limone, arancia, mela, pera, pesca, ananas, melone, anguria.",
          "caption": "Gli 11 frutti dal più piccolo al più grande. Due uguali formano il successivo."
        },
        {
          "type": "p",
          "text": "Fai cadere solo i cinque frutti più piccoli (dalla ciliegia all'arancia), quindi un'anguria richiede tante fusioni: vale **1024 ciliegie**."
        }
      ]
    },
    {
      "heading": "1. Il frutto grande in un angolo, poi dal più grande al più piccolo",
      "blocks": [
        {
          "type": "p",
          "text": "Scegli un angolo in basso per il frutto più grande e tienilo lì. Accanto, metti le misure successive in discesa, come una scala. Così ogni fusione si sposta verso l'angolo: due pesche diventano un ananas proprio accanto al tuo ananas."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                8,
                16,
                116
              ],
              [
                7,
                45.7,
                118.2
              ],
              [
                6,
                71.7,
                119.8
              ],
              [
                5,
                89.4,
                105.5
              ],
              [
                4,
                91.2,
                86.2
              ],
              [
                2,
                60.7,
                105
              ],
              [
                1,
                33.2,
                104.4
              ],
              [
                0,
                3.6,
                100.8
              ]
            ]
          },
          "alt": "Una cassetta con un ananas in basso a sinistra, poi una pesca, una pera e una mela sul fondo, sempre più piccole verso destra, con frutti piccoli sopra.",
          "caption": "Una buona cassetta: il frutto più grande nell'angolo, gli altri sempre più piccoli lungo il fondo."
        },
        {
          "type": "tip",
          "text": "È la stessa idea di tenere la tessera più alta in un angolo nel [2048](/it/guide/come-vincere-a-2048/)."
        }
      ]
    },
    {
      "heading": "2. Non seppellire mai i frutti piccoli",
      "blocks": [
        {
          "type": "p",
          "text": "Una ciliegia sotto una pera resta bloccata finché la pera non si fonde, e occupa spazio per tutta la partita. Lascia cadere i frutti piccoli **in cima al mucchio o sul loro gemello**, mai in un buco dove cadrà un frutto grande."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                1,
                50,
                127.2
              ],
              [
                6,
                22,
                119.8
              ],
              [
                7,
                74,
                118.2
              ],
              [
                0,
                50,
                118.9
              ],
              [
                5,
                50,
                104.7
              ]
            ],
            "ring": [
              0,
              3
            ]
          },
          "alt": "Una cassetta dove una fragola e una ciliegia piccole sono bloccate sul fondo tra una pera e una pesca, sotto una mela; i frutti bloccati sono cerchiati in rosso.",
          "caption": "Male: la fragola e la ciliegia sono bloccate sotto la mela."
        }
      ]
    },
    {
      "heading": "3. Usa il frutto Prossimo",
      "blocks": [
        {
          "type": "p",
          "text": "Il riquadro **Prossimo** mostra cosa arriva dopo questo lancio. Se è il gemello di un frutto in cima, lasciagli il posto libero. Se è una ciliegia, prepara una coppia di ciliegie, non una ciliegia sola in mezzo."
        }
      ]
    },
    {
      "heading": "4. Piccoli trucchi che aiutano",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Lascia cadere un frutto **accanto** al suo gemello, non sopra un altro frutto in mezzo: rotolano l'uno verso l'altro.",
            "Una fusione può **spingere** i frutti vicini: pensa alla reazione a catena prima di lasciare.",
            "Tieni libero il **centro**: una mela ferma in mezzo divide la cassetta in due.",
            "Niente fretta: c'è una breve attesa tra un frutto e l'altro, ma nessun limite di tempo."
          ]
        }
      ]
    },
    {
      "heading": "Allenati gratis",
      "blocks": [
        {
          "type": "p",
          "text": "Il [Gioco dell'Anguria](/it/giochi/gioco-dell-anguria/) è la versione gratuita di GameLake: **Insegnami** mostra la mossa migliore di Hops (una fusione, il buco più basso o il bordo) e il perché. La **Cassetta del giorno** dà a tutti la stessa frutta, con un solo tentativo."
        }
      ]
    }
  ],
  "faq": [
    [
      "Come si fa l'anguria nel gioco dell'anguria?",
      "Fondendo due meloni. Per arrivarci tieni il frutto più grande in un angolo e costruisci una fila dal più grande al più piccolo, così ogni fusione alimenta la successiva."
    ],
    [
      "Qual è l'ordine dei frutti nel gioco dell'anguria?",
      "Nel Gioco dell'Anguria: ciliegia, fragola, uva, limone, arancia, mela, pera, pesca, ananas, melone, anguria. Guarda [l'ordine completo dei frutti](/it/guide/ordine-frutta-gioco-anguria/)."
    ],
    [
      "Cosa succede quando due angurie si toccano?",
      "Scoppiano ed escono dalla cassetta: 66 punti e tanto spazio libero."
    ],
    [
      "Quando finisce la partita?",
      "Quando la frutta resta sopra la linea rossa per 2 secondi."
    ]
  ],
  "related": [
    "fruit-merge-fruit-order",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
