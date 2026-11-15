import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-rooftop-scramble",
  "slug": "come-giocare-a-rooftop-scramble",
  "game": "rooftop",
  "title": "Come giocare a Rooftop Scramble: comandi e mosse del gioco di parkour",
  "seoTitle": "Come giocare a Rooftop Scramble: comandi | GameLake",
  "description": "Come giocare a Rooftop Scramble, gioco di parkour gratis: cambia corsia, salta, scivola, gira agli angoli e usa i potenziamenti. Con immagini.",
  "answer": "Per giocare a [Rooftop Scramble](/it/giochi/rooftop-scramble/), **scorri a sinistra o a destra per cambiare corsia, in su per saltare e in giù per scivolare** (frecce o WASD sul computer). Ogni tetto finisce con un angolo: **scorri verso la svolta mentre ti avvicini**. Salta barriere e vuoti, scivola sotto sbarre e fili del bucato, aggira le casse e resta davanti allo stormo di piccioni. Vince l'ultimo ancora in corsa.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Le basi: tre corsie e uno stormo alle spalle",
      "blocks": [
        {
          "type": "p",
          "text": "[Rooftop Scramble](/it/giochi/rooftop-scramble/) è un gioco di parkour e un endless runner insieme: fino a 8 corridori corrono sui tetti della città nello stesso momento e non c'è traguardo. Uno stormo di piccioni insegue la coda della corsa e accelera col passare del round; chi viene raggiunto è fuori. Vince l'ultimo corridore (o, in Coppie, l'ultima squadra) ancora in corsa."
        },
        {
          "type": "ul",
          "items": [
            "**Tre corsie.** Ogni tetto ha una corsia sinistra, centrale e destra. Quasi tutti gli ostacoli ne chiudono una o due, quindi c'è sempre un passaggio.",
            "**Angoli.** Ogni tetto finisce con un angolo a sinistra o a destra. Lì devi girare, altrimenti finisci contro il muro.",
            "**Monete e casse.** Le monete comprano felpe, scarpe e scie in Look. Una cassa gialla ti dà un potenziamento."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "low",
                "lane": -1,
                "d": 10
              },
              {
                "k": "block",
                "lane": 1,
                "d": 13
              },
              {
                "k": "high",
                "lane": 0,
                "d": 19
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 24
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 26
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 28
              },
              {
                "k": "box",
                "lane": 0,
                "d": 31
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 4,
                "tone": "you",
                "label": "Tu"
              }
            ],
            "path": [
              [
                0,
                6
              ],
              [
                0,
                36
              ]
            ],
            "tags": [
              {
                "lane": -1,
                "d": 6.5,
                "text": "Salta la barriera"
              },
              {
                "lane": 1,
                "d": 9.5,
                "text": "Aggira le casse"
              },
              {
                "lane": 0,
                "d": 22,
                "text": "Scivola sotto la sbarra"
              },
              {
                "lane": 0,
                "d": 35,
                "text": "Cassa potenziamento"
              }
            ]
          },
          "alt": "Un tetto visto dall'alto con tre corsie: una barriera a strisce nella corsia sinistra, casse in quella destra, una sbarra in quella centrale, monete a destra e una cassa potenziamento al centro. Il tuo corridore è in basso, nella corsia centrale.",
          "caption": "Leggi il tetto davanti: salta la barriera a strisce, aggira le casse e scivola sotto la sbarra gialla."
        }
      ]
    },
    {
      "heading": "2. Comandi: salta, scivola o cambia corsia",
      "blocks": [
        {
          "type": "p",
          "text": "Sul telefono si gioca scorrendo: sinistra e destra cambiano corsia, su salta, giù scivola (e ti riporta giù in fretta se sei in aria). Sul computer usa ← → o A D per muoverti, ↑, W o Spazio per saltare, e ↓, S o Maiusc per scivolare. Ogni ostacolo chiede una di queste mosse:"
        },
        {
          "type": "table",
          "head": [
            "Cosa c'è sul tetto",
            "Cosa fare"
          ],
          "rows": [
            [
              "Barriera a strisce (bassa)",
              "Salta"
            ],
            [
              "Sbarra gialla, filo del bucato o cartellone rotante",
              "Scivola sotto"
            ],
            [
              "Casse, condizionatori o una pila di bidoni",
              "Cambia corsia (un salto normale è troppo basso; solo il Doppio salto li supera)"
            ],
            [
              "Bidone che rotola o braccio di una turbina",
              "Saltalo o cambia corsia"
            ],
            [
              "Vuoto tra due tetti",
              "Salta, oppure usa l'asse o la teleferica (sotto)"
            ],
            [
              "Botola o sfiato di vapore",
              "Saltaci sopra (il vapore esce a ritmo, puoi anche aspettare la pausa)"
            ],
            [
              "Lucernario di vetro",
              "Scivolaci sopra per uno scatto; se ci corri, scivoli e cadi"
            ]
          ]
        },
        {
          "type": "tip",
          "text": "Hai saltato un attimo troppo presto? Il gioco tiene il comando per un istante e salta appena atterri, così due tocchi veloci superano una fila di barriere."
        }
      ]
    },
    {
      "heading": "3. Girare agli angoli",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni tetto finisce con un angolo quadrato e il tetto successivo va a sinistra o a destra. Scorri (o premi) verso la svolta mentre ti avvicini. Quando la svolta conta, la freccia sullo schermo diventa verde con una ✓. Se scorri proprio nell'angolo giri subito; se lo fai prima, la svolta aspetta l'angolo. Esci dall'angolo nella stessa corsia in cui sei entrato: sinistra resta sinistra, centro resta centro, destra resta destra."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 30,
            "turn": "R",
            "window": 18,
            "runners": [
              {
                "lane": -1,
                "d": 5,
                "tone": "you",
                "label": "Tu"
              }
            ],
            "path": [
              [
                -1,
                7
              ],
              [
                -1,
                35.900000000000006
              ],
              [
                2.7,
                35.900000000000006
              ]
            ],
            "tags": [
              {
                "lane": 0,
                "d": 21,
                "text": "Scorri a destra qui"
              },
              {
                "lane": 0,
                "d": 9,
                "text": "Puoi ancora cambiare corsia"
              }
            ]
          },
          "alt": "Un tetto che finisce con un angolo a destra. Gli ultimi 18 metri prima dell'angolo sono ombreggiati. Il tuo corridore è nella corsia sinistra; una linea tratteggiata sale fino all'angolo e gira a destra, restando nella corsia sinistra del tetto successivo.",
          "caption": "Scorri verso la svolta in qualsiasi punto della zona ombreggiata. Mantieni la tua corsia nell'angolo."
        },
        {
          "type": "ul",
          "items": [
            "**Mentre ti avvicini puoi ancora cambiare corsia.** Scorrere verso la svolta ti sposta di una corsia da quel lato e conta anche come svolta. Nella corsia dal lato della svolta conta solo come svolta.",
            "**L'hai mancata?** Finisci contro il muro in fondo all'angolo, cadi e ti rialzi già girato nel verso giusto, ma perdi tempo e lo stormo si avvicina."
          ]
        }
      ]
    },
    {
      "heading": "4. Vuoti, assi, teleferiche e grondaie",
      "blocks": [
        {
          "type": "p",
          "text": "I tetti sono separati da vuoti da saltare. Alcuni hanno un'**asse** in una corsia: corrici sopra senza saltare. I vuoti larghi hanno **teleferiche** sulle due corsie esterne: entra in una delle due e attraversi in un lampo; la corsia centrale non ha cavo, quindi cadi. Se il tetto di fronte è più alto, corri verso il muro: afferri la grondaia e ti arrampichi. Se cadi in un vuoto, risali subito dopo, più lento."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "gap",
                "d": 13,
                "len": 5
              },
              {
                "k": "plank",
                "lane": 1,
                "d": 13,
                "len": 5
              },
              {
                "k": "gap",
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": -1,
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": 1,
                "d": 30,
                "len": 6
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "jump": true
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 5,
                "text": "Salta il vuoto"
              },
              {
                "lane": 1,
                "d": 20,
                "text": "Asse: corri e basta"
              },
              {
                "lane": 0,
                "d": 37,
                "text": "Teleferiche ai lati"
              }
            ]
          },
          "alt": "Due vuoti su un tetto. Il primo ha un'asse nella corsia destra e il tuo corridore lo salta al centro. Il secondo, più largo, ha teleferiche sopra le corsie sinistra e destra.",
          "caption": "Salta i vuoti o usa l'asse. Su quelli larghi, scegli una corsia esterna per la teleferica."
        }
      ]
    },
    {
      "heading": "5. Potenziamenti, spinte e partite con gli amici",
      "blocks": [
        {
          "type": "p",
          "text": "Passa attraverso una cassa gialla per prendere un potenziamento. Premi E (o tocca il suo pulsante) per usarlo, o R per darlo a qualcun altro."
        },
        {
          "type": "ul",
          "items": [
            "**Turbo, Scudo a bolla, Doppio salto:** uno scatto, uno scudo che incassa un colpo al posto tuo e un secondo salto in aria che supera ciò che gli altri non passano.",
            "**Granata appiccicosa, Pista di ghiaccio:** si lasciano dietro per far cadere chi segue.",
            "**Sacchetto di pane, Gavettone:** si tirano a qualcuno davanti. Un anello rosso mostra dove cadranno, quindi il bersaglio può cambiare corsia.",
            "**Spingi (Q):** sbilancia il corridore accanto a te o appena davanti. Se preme Q in tempo, contrattacca e a cadere sei tu."
          ]
        },
        {
          "type": "p",
          "text": "Per sfidare gli amici, tocca **Gioca con gli amici** e condividi l'invito. Ognuno tocca un posto (in Coppie, due posti vicini sono una squadra) e l'host avvia la gara; Hops corre nei posti liberi. Pronto? [Gioca a Rooftop Scramble](/it/giochi/rooftop-scramble/) o leggi i [consigli per la gara di parkour](/it/guide/consigli-gara-di-parkour/) per iniziare a vincere."
        }
      ]
    }
  ],
  "faq": [
    [
      "Come si gira in Rooftop Scramble?",
      "Scorri (o premi la freccia) verso la svolta mentre arrivi a un angolo. La freccia diventa verde quando la svolta conta, ed esci nella stessa corsia in cui sei entrato."
    ],
    [
      "Come si superano casse e bidoni?",
      "Non si saltano: un salto normale è troppo basso. Cambia corsia o usa il potenziamento Doppio salto, il cui secondo salto arriva abbastanza in alto."
    ],
    [
      "Cosa succede se cadi in un vuoto?",
      "Risali subito dopo il vuoto, ma perdi tempo e lo stormo di piccioni si avvicina. Con lo Scudo a bolla, invece, rimbalzi fuori."
    ],
    [
      "Si può giocare a Rooftop Scramble con la tastiera?",
      "Sì. ← → o A D per muoverti e girare, ↑, W o Spazio per saltare, ↓, S o Maiusc per scivolare, Q per spingere, E per usare un potenziamento e R per darlo."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "dinosaur-game-high-score-tips",
    "how-to-drift"
  ]
};

export default article;
