import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "parkour-race-tips",
  "slug": "consigli-gara-di-parkour",
  "game": "rooftop",
  "title": "Consigli per la gara di parkour: come vincere a Rooftop Scramble",
  "seoTitle": "Consigli gara di parkour: come vincere | GameLake",
  "description": "Come vincere una gara di parkour in Rooftop Scramble: sfuggi allo stormo, leggi il tetto in anticipo, contrattacca le spinte e gioca in Coppie.",
  "answer": "Per vincere una gara di parkour in [Rooftop Scramble](/it/giochi/rooftop-scramble/), **non essere l'ultimo**: lo stormo di piccioni elimina la coda della corsa, quindi vince chi corre ancora alla fine. **Guarda un tetto più avanti**, gira presto, tieni lo scudo per i vuoti, **contrattacca le spinte con Q**, tira il pane a chi ti sta subito davanti e, in Coppie, **lancia il tuo compagno** davanti al gruppo.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Vincere vuol dire non essere ultimo",
      "blocks": [
        {
          "type": "p",
          "text": "In [Rooftop Scramble](/it/giochi/rooftop-scramble/) non c'è traguardo. Lo stormo di piccioni insegue la coda della corsa, all'inizio un po' più lento di te e poi più veloce, e chi viene raggiunto è fuori. Quindi la gara si vince restando lontano dalla coda, round dopo round, finché resti l'ultimo corridore (o l'ultima squadra). Un grande vantaggio è bello; un vantaggio sicuro è meglio."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "flock": 2,
            "runners": [
              {
                "lane": 1,
                "d": 34,
                "tone": "rival"
              },
              {
                "lane": 0,
                "d": 24,
                "tone": "you",
                "label": "Tu"
              },
              {
                "lane": -1,
                "d": 11,
                "tone": "rival"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 7,
                "text": "Lo stormo prende l'ultimo"
              },
              {
                "lane": 0,
                "d": 17,
                "text": "Lascia qualcuno dietro"
              }
            ]
          },
          "alt": "Un tetto con tre corridori: un rivale molto avanti, tu al centro e un secondo rivale verso il fondo. Lo stormo di piccioni è in basso sul tetto, subito dietro l'ultimo.",
          "caption": "Lo stormo prende l'ultimo. Non serve essere in testa, basta stare davanti a qualcuno."
        }
      ]
    },
    {
      "heading": "2. Leggi il tetto con un secondo di anticipo",
      "blocks": [
        {
          "type": "p",
          "text": "Quasi tutti gli incidenti succedono perché guardi il tuo corridore invece del tetto davanti. Guarda il prossimo ostacolo, non quello su cui sei."
        },
        {
          "type": "ul",
          "items": [
            "**Scegli presto la corsia.** Casse e pile di bidoni chiudono una corsia intera, quindi spostati prima di arrivarci.",
            "**Gira presto.** Scorri per l'angolo appena lo vedi arrivare; la freccia diventa verde quando la svolta conta. Scorrere verso la svolta mentre ti avvicini ti sposta anche di una corsia.",
            "**Scivola sui lucernari.** Scivolare sul vetro ti dà velocità; correndoci sopra scivoli e cadi.",
            "**Corsie esterne per le teleferiche.** Sui vuoti larghi la teleferica passa solo sopra le corsie sinistra e destra."
          ]
        }
      ]
    },
    {
      "heading": "3. Tieni lo scudo per i vuoti",
      "blocks": [
        {
          "type": "p",
          "text": "Lo Scudo a bolla incassa un colpo per te: una barriera, un pallet, un getto di vapore e persino una caduta in un vuoto, da cui rimbalzi fuori. Se sei verso il fondo, tienilo invece di sprecarlo sulla prima barriera, e dai quello in più a un compagno in difficoltà."
        },
        {
          "type": "tip",
          "text": "Qualcuno è intrappolato nel bucato o in una botola? Passagli attraverso per liberarlo. Dà punti fair play e, in Coppie, potrebbe essere il tuo compagno."
        }
      ]
    },
    {
      "heading": "4. Spinte e contrattacchi",
      "blocks": [
        {
          "type": "p",
          "text": "Premi Q (o il pulsante Spingi) accanto a un corridore o subito dietro di lui. La spinta lo sposta di una corsia, lontano da te, quindi è più forte quando in quella corsia c'è qualcosa di pericoloso:"
        },
        {
          "type": "table",
          "head": [
            "Spingilo quando…",
            "Cosa succede"
          ],
          "rows": [
            [
              "c'è una barriera, sbarra o cassa subito davanti nella corsia in cui finisce",
              "ci sbatte e cade"
            ],
            [
              "è su una teleferica",
              "cade nel vuoto"
            ],
            [
              "non c'è niente in mezzo",
              "barcolla e rallenta"
            ],
            [
              "preme Q in tempo (pulsante rosso CONTRATTACCA!)",
              "a cadere sei tu"
            ]
          ]
        }
      ]
    },
    {
      "heading": "5. Tira a chi ti sta subito davanti",
      "blocks": [
        {
          "type": "p",
          "text": "Il Sacchetto di pane e il Gavettone si tirano a qualcuno davanti a te. Il gavettone inzuppa e rallenta il bersaglio, e se c'è un muro vicino lo manda contro. Il pane attira i piccioni su chi viene colpito, perfetto contro chi ti sta subito davanti quando sei verso il fondo. Tirare ti rallenta un po', quindi tira su un tratto libero. Se un anello rosso cade nella tua corsia, cambia corsia."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "crumbs",
                "lane": 1,
                "d": 30,
                "len": 3
              }
            ],
            "runners": [
              {
                "lane": 1,
                "d": 30,
                "tone": "rival"
              },
              {
                "lane": 0,
                "d": 8,
                "tone": "you",
                "label": "Tu"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  11
                ],
                "to": [
                  0.9,
                  26
                ],
                "tone": "you"
              }
            ],
            "tags": [
              {
                "lane": -1,
                "d": 24,
                "text": "Tira a chi è subito davanti"
              }
            ]
          },
          "alt": "Tu, in basso sul tetto, tiri un sacchetto di pane lungo una freccia verso un rivale più in alto nella corsia destra, fermo su delle briciole.",
          "caption": "Pane su chi è davanti; un anello rosso nella tua corsia vuol dire cambia corsia."
        }
      ]
    },
    {
      "heading": "6. Coppie: lancia il tuo compagno",
      "blocks": [
        {
          "type": "p",
          "text": "In Coppie corri in una squadra di due. Vi attraversate e le tue spinte non colpiscono mai il compagno. Mettiti subito dietro di lui e premi Q: lo lanci in un lungo balzo in avanti."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "runners": [
              {
                "lane": 0,
                "d": 15,
                "tone": "mate",
                "label": "Compagno"
              },
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "label": "Tu"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  18
                ],
                "to": [
                  0,
                  36
                ],
                "tone": "mate"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 4,
                "text": "Subito dietro: premi Q"
              }
            ]
          },
          "alt": "Il tuo compagno subito davanti a te nella corsia centrale, con una lunga freccia verso l'alto che mostra il balzo dopo aver premuto Q.",
          "caption": "Subito dietro il compagno, Q lo lancia lontano."
        },
        {
          "type": "ul",
          "items": [
            "Con lo stormo vicino, lancia quello più indietro: alla squadra basta un corridore ancora in piedi.",
            "Restate nella stessa corsia sui rettilinei, così un lancio è sempre pronto.",
            "Dai i potenziamenti (R) a chi ne ha più bisogno."
          ]
        }
      ]
    },
    {
      "heading": "7. Allenati, poi sfida gli amici",
      "blocks": [
        {
          "type": "p",
          "text": "Corri contro Hops con 4, 6 o 8 corridori per imparare i tetti, poi tocca **Gioca con gli amici** e condividi l'invito. Fino a 8 persone corrono in un gruppo e Hops occupa i posti liberi. [Gioca a Rooftop Scramble](/it/giochi/rooftop-scramble/) e scopri chi resta per ultimo sui tetti."
        }
      ]
    }
  ],
  "faq": [
    [
      "Come si vince a Rooftop Scramble?",
      "Essendo l'ultimo corridore (o l'ultima squadra) ancora in corsa. Lo stormo di piccioni elimina chi sta in fondo, quindi a vincere è chi resta lontano dalla coda."
    ],
    [
      "Come si contrattacca una spinta?",
      "Quando qualcuno ti spinge compare un pulsante rosso CONTRATTACCA!. Premi Q o toccalo in tempo e a cadere è chi ti spingeva."
    ],
    [
      "A cosa serve il pane?",
      "Il Sacchetto di pane attira i piccioni su chi viene colpito: lo circondano e lo rallentano. Non passare sulle tue briciole."
    ],
    [
      "Come si lancia il compagno in Coppie?",
      "Mettiti subito dietro il compagno e premi Q. Invece di spingerlo, lo lanci in un lungo balzo in avanti."
    ]
  ],
  "related": [
    "how-to-play-rooftop-scramble",
    "dinosaur-game-high-score-tips",
    "ragdoll-fight-tips"
  ]
};

export default article;
