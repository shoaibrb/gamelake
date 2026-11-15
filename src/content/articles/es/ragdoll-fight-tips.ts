import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "ragdoll-fight-tips",
  "slug": "consejos-peleas-ragdoll",
  "game": "stickragdoll",
  "title": "Consejos para peleas ragdoll: cómo ganar peleas de stickman",
  "seoTitle": "Consejos para peleas ragdoll de stickman | GameLake",
  "description": "Cómo ganar peleas ragdoll: cúbrete y desvía, agarra a quien solo se cubre, encadena golpes y lanzamientos, usa las armas y guarda el Especial.",
  "answer": "Para ganar una pelea ragdoll, **primero cúbrete y luego contesta**: mantén atrás para cubrirte, toca atrás justo cuando llega el golpe para desviarlo y castiga. **Agarra a quien no deja de cubrirse**, encadena puñetazos con un lanzamiento para seguir pegando en el aire y **guarda el Especial** para un hueco. En [Ragdoll Ruckus](/es/juegos/juego-de-pelea-stickman/) ganas la pelea al llevarte 2 rondas.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Cómo se gana una pelea ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Cada pelea de [Ragdoll Ruckus](/es/juegos/juego-de-pelea-stickman/) es al mejor de 3 rondas. Ganas una ronda dejando K.O. al rival o con más vida cuando se acaban los 60 segundos. Importan tres medidores:"
        },
        {
          "type": "ul",
          "items": [
            "**Vida.** Cada golpe limpio quita un poco; los golpes cubiertos casi nada.",
            "**Chi.** Se llena al pegar y al recibir. Cuando brilla, el Especial está listo (el tentempié de Samon necesita dos barras).",
            "**Rondas.** Dos rondas ganan la pelea, así que si vas muy por delante al final, protégelo: cúbrete y deja correr el reloj."
          ]
        }
      ]
    },
    {
      "heading": "2. Combos: puñetazo, lanzamiento y golpes en el aire",
      "blocks": [
        {
          "type": "p",
          "text": "Puño una y otra vez hace jab, jab, directo y gancho; el gancho lo levanta. La Patada cierra cualquier serie con una patada giratoria que lo hace rebotar en la pared. Lanzar lo manda arriba para que saltes tras él y sigas pegando en el aire."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "street",
            "cols": 3,
            "panels": [
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.25,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Puño ×4"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Lanzar"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  },
                  {
                    "a": [
                      "up"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.12
                  }
                ],
                "words": true,
                "tag": "3",
                "label": "Salta tras él"
              }
            ]
          },
          "alt": "Tres imágenes del juego. 1: Script da cuatro puñetazos seguidos, con estelas que muestran cada paso, y Trickster retrocede. 2: el lanzamiento de Script manda a Trickster por los aires. 3: Script salta tras él para volver a pegarle en el aire.",
          "caption": "Un combo básico: puño, puño, puño, lanzar y salta tras él para seguir pegando."
        },
        {
          "type": "ul",
          "items": [
            "**Empieza con un jab.** Es el golpe más rápido y la serie sigue sola mientras pulses Puño.",
            "**Termina con Patada cerca de una pared.** La patada giratoria lo hace rebotar y vuelve hacia ti.",
            "**Lanza cuando esté cerca y aturdido.** En el aire no puede cubrirse, así que entran todos los golpes."
          ]
        }
      ]
    },
    {
      "heading": "3. Cubrirse, desviar y cubrirse abajo",
      "blocks": [
        {
          "type": "p",
          "text": "Mantén atrás (lejos del rival) para cubrirte. Si tocas atrás justo cuando llega el golpe, lo **desvías** (parry): se queda aturdido y vendido. Agáchate y mantén atrás para cubrir las patadas bajas; de pie no las paras."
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
          "type": "tip",
          "text": "Casi todas las series acaban con un golpe grande y lento que se ve venir. Cubre los primeros golpes, desvía el último y contesta mientras está aturdido."
        }
      ]
    },
    {
      "heading": "4. Agarra al que se cubre demasiado",
      "blocks": [
        {
          "type": "p",
          "text": "Un agarre atraviesa la guardia. Acércate y pulsa Agarrar: le haces una llave, un rodillazo y lo lanzas hacia donde miras. Si te agarran, pulsa Agarrar rápido para soltarte. Eso sí, el agarre tarda en salir: no lo intentes contra alguien que está golpeando."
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
      "heading": "5. Usa las armas",
      "blocks": [
        {
          "type": "p",
          "text": "Con las armas activadas, de vez en cuando cae alguna al escenario. Ponte encima y pulsa Agarrar para cogerla, Puño o Patada para golpear y Agarrar otra vez para lanzarla. Cada una se rompe tras unos golpes, así que lánzala cuando esté a punto de acabarse."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Ronin",
                "b": "Script",
                "gap": 130,
                "weapon": "bat",
                "steps": [
                  {
                    "a": [
                      "kick"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  }
                ],
                "words": true,
                "label": "Bate"
              },
              {
                "a": "Script",
                "b": "Volt",
                "gap": 130,
                "weapon": "pan",
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Sartén"
              }
            ]
          },
          "alt": "Dos imágenes del juego en la Puerta de la Luna de Sangre. Ronin batea a Script; Script golpea a Volt con una sartén y aparece ¡BONK!",
          "caption": "Las armas pegan más fuerte que los puños, pero se gastan."
        },
        {
          "type": "table",
          "head": [
            "Arma",
            "Para qué sirve"
          ],
          "rows": [
            [
              "Bate de béisbol",
              "Con Patada es un home run que lo hace rebotar en la pared"
            ],
            [
              "Sartén",
              "Lo deja mareado; una sartén de metal también desvía golpes"
            ],
            [
              "Nunchakus",
              "Golpes pequeños y muy rápidos"
            ],
            [
              "Pollo de goma",
              "Casi no hace daño, pero lo manda volando"
            ],
            [
              "Silla plegable",
              "Un golpe enorme y se rompe"
            ],
            [
              "Plátano",
              "Al golpear sueltas la cáscara delante del rival para que resbale (Samon se lo come)"
            ],
            [
              "Cono",
              "Bonk, y puede acabar en su cabeza (Callejón)"
            ],
            [
              "Paraguas",
              "Ábrelo para parar lo que te lanzan y para bajar flotando (Callejón)"
            ],
            [
              "Rastrillo",
              "Mucho alcance; si pisas uno en el suelo, te da (Casa de Té)"
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Conoce el Especial de tu luchador",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Luchador",
            "Especial",
            "Cómo usarlo"
          ],
          "rows": [
            [
              "Script",
              "Pico de Lag",
              "Se congela, se teletransporta y el corte llega tarde: úsalo de cerca"
            ],
            [
              "Trickster",
              "Truco del Sombrero",
              "El sombrero encoge al rival, y encogido no puede atacar"
            ],
            [
              "Syla",
              "Paz Interior",
              "La cura y obliga al otro a sentarse"
            ],
            [
              "Samon",
              "Pausa para Picar",
              "Se cura comiendo; si le pegas mientras come, te devuelve un barrigazo de daño doble"
            ],
            [
              "Kuro",
              "Acto de Desaparición",
              "Un combo de magia largo y absurdo"
            ],
            [
              "Volt",
              "Llamada del Trueno",
              "Caen tres rayos donde estabas: no te quedes quieto"
            ],
            [
              "Ronin",
              "Palma del Trueno",
              "Un golpe de palma enorme"
            ],
            [
              "Juno",
              "Colmillo Ascendente",
              "Un gancho ascendente rápido"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Practica con **Consejos del entrenador** activados: un aviso en la pelea te dice cuándo cubrirte, barrer, agarrar o usar el Especial. Luego [juega a Ragdoll Ruckus](/es/juegos/juego-de-pelea-stickman/) en Fácil, Medio o Difícil, o pelea online con un amigo."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cómo se gana en los juegos de peleas ragdoll?",
      "Cúbrete primero y contesta cuando falle o se pare. Agarra a quien se cubre, encadena puñetazos con lanzamientos y guarda el Especial para un hueco claro. En Ragdoll Ruckus ganas la pelea con 2 rondas."
    ],
    [
      "¿Cómo se hacen combos en Ragdoll Ruckus?",
      "Pulsa Puño varias veces para una serie de cuatro golpes que acaba en gancho, cierra las series con Patada para que rebote en la pared o usa Lanzar y salta tras él para pegarle en el aire."
    ],
    [
      "¿Por qué no puedo atacar cuando me da el sombrero de Trickster?",
      "El Truco del Sombrero te encoge unos segundos y un luchador encogido tiene demasiado miedo para atacar. Huye y cúbrete hasta recuperar tu tamaño."
    ],
    [
      "¿Cómo se hace un parry?",
      "Toca atrás (lejos del rival) justo cuando llega el golpe. Mantener atrás cubre; un toque a tiempo lo desvía y deja aturdido al rival."
    ],
    [
      "¿Puedo jugar peleas ragdoll con un amigo?",
      "Sí. En Ragdoll Ruckus elige En línea y luego Jugar con un amigo y envía el enlace, o Partida rápida para pelear con quien esté buscando."
    ]
  ],
  "related": [
    "what-is-a-parry",
    "what-is-ragdoll-physics",
    "air-hockey-tips"
  ]
};

export default article;
