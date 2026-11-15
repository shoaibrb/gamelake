import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-parry",
  "slug": "que-es-un-parry",
  "game": "stickragdoll",
  "title": "¿Qué es un parry? Cómo cubrirse y desviar en juegos de peleas",
  "seoTitle": "¿Qué es un parry? Cubrirse o desviar | GameLake",
  "description": "Un parry es una defensa en el momento justo que para el golpe y deja vendido al rival. Cómo funciona, cubrirse o desviar y por qué el agarre gana.",
  "answer": "Un **parry** (desvío) es una defensa en el momento exacto: en vez de aguantar el golpe como al cubrirte, lo recibes justo a tiempo, el ataque sale desviado y **el atacante queda vendido**. En [Ragdoll Ruckus](/es/juegos/juego-de-pelea-stickman/) desvías **tocando atrás justo cuando llega el golpe**; mantener atrás es cubrirse sin más.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Cubrirse o desviar",
      "blocks": [
        {
          "type": "p",
          "text": "Los dos paran el daño. La diferencia está en el momento y en lo que pasa después:"
        },
        {
          "type": "table",
          "head": [
            "",
            "Cubrirse",
            "Parry"
          ],
          "rows": [
            [
              "Cómo",
              "Mantén atrás antes del golpe",
              "Toca atrás justo cuando llega"
            ],
            [
              "Momento",
              "Fácil: en cualquier momento antes",
              "Difícil: un margen corto"
            ],
            [
              "Daño",
              "Casi ninguno",
              "Ninguno"
            ],
            [
              "Después",
              "Los dos podéis volver a actuar",
              "El atacante queda aturdido: contesta"
            ],
            [
              "Riesgo",
              "Un agarre lo atraviesa",
              "Si fallas el momento, te comes el golpe"
            ]
          ]
        }
      ]
    },
    {
      "heading": "2. Cómo cubrirse y desviar en Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "La defensa funciona igual para todos los luchadores. Aquí, Syla contra Volt:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "dusk",
            "cols": 3,
            "panels": [
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.06
                  }
                ],
                "words": true,
                "label": "Atrás: cubrirse"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "punch"
                    ],
                    "s": 0.04
                  },
                  {
                    "a": [
                      "back"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.06
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Toque al golpe: parry"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down",
                      "kick"
                    ],
                    "s": 0.12
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.1
                  }
                ],
                "words": true,
                "label": "Agachado + atrás"
              }
            ]
          },
          "alt": "Tres imágenes del juego. Syla cubre de pie el puñetazo de Volt; luego toca atrás justo cuando llega y aparece ¡DESVÍO! mientras Volt se tambalea; luego se agacha y cubre su patada baja.",
          "caption": "Cubrirse, desviar y cubrirse abajo, con los movimientos del propio juego."
        },
        {
          "type": "ol",
          "items": [
            "**Cubrirse:** mantén atrás, lejos del rival, antes de que llegue el golpe. En el móvil, empuja el joystick hacia atrás.",
            "**Parry:** suelta y toca atrás justo cuando llega su golpe. Fíjate en el inicio del movimiento, no en el final.",
            "**Guardia baja:** agáchate y mantén atrás. De pie no paras patadas bajas ni barridos.",
            "**Castiga:** tras un parry queda aturdido un instante, así que contesta enseguida con una serie de puños o un lanzamiento."
          ]
        }
      ]
    },
    {
      "heading": "3. Por qué el agarre gana a la guardia",
      "blocks": [
        {
          "type": "p",
          "text": "Un agarre atraviesa la guardia y el parry, así que cubrirse todo el rato es una trampa. Si te agarran, pulsa Agarrar rápido para soltarte. Si tu rival no deja de cubrirse, agárralo tú."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "garden",
            "cols": 2,
            "panels": [
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Agarrar"
              },
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  },
                  {
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35,
                    "ghost": true
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Lanzar"
              }
            ]
          },
          "alt": "Dos imágenes del juego. Juno agarra a Ronin mientras se cubre y le hace una llave; luego lo lanza y Ronin sale volando dando vueltas.",
          "caption": "El agarre gana a la guardia: llave y lanzamiento."
        }
      ]
    },
    {
      "heading": "4. Consejos para el parry",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Aprende el último golpe.** Las series acaban en un golpe lento y grande (el gancho, la patada giratoria). Cubre los rápidos del principio y desvía ese.",
            "**No adivines.** Un toque demasiado pronto es solo una guardia corta; demasiado tarde, te comes el golpe.",
            "**El metal también desvía.** Con una sartén en la mano, un golpe a tiempo hace ¡CLANG! y aparta el ataque.",
            "**Lo que te lanzan.** Un paraguas abierto para todo lo que te tiran."
          ]
        },
        {
          "type": "tip",
          "text": "Activa **Consejos del entrenador** en [Ragdoll Ruckus](/es/juegos/juego-de-pelea-stickman/) y un aviso en la pelea te dice cuándo cubrirte y cuándo barrer o agarrar."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Qué significa parry en los juegos de peleas?",
      "Un parry es una defensa en el momento justo que desvía un ataque y deja al atacante vendido un instante para contraatacar. Es más arriesgado que cubrirse, pero premia el buen tempo."
    ],
    [
      "¿Qué diferencia hay entre cubrirse y hacer parry?",
      "Cubrirse se mantiene antes del golpe y para casi todo el daño; el parry se hace en el instante del golpe, lo para todo y aturde al atacante."
    ],
    [
      "¿Se puede desviar todo?",
      "En Ragdoll Ruckus puedes desviar puñetazos, patadas y golpes con armas, pero no agarres. Los ataques bajos se cubren o desvían agachado."
    ],
    [
      "¿Un parry es lo mismo que un contraataque?",
      "No exactamente. El parry desvía el ataque; el contraataque es el golpe que das después, mientras está vendido."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-ragdoll-physics",
    "ping-pong-tips"
  ]
};

export default article;
