import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-rooftop-scramble",
  "slug": "como-jugar-rooftop-scramble",
  "game": "rooftop",
  "title": "Cómo jugar a Rooftop Scramble: controles y movimientos del juego de parkour",
  "seoTitle": "Cómo jugar a Rooftop Scramble: controles | GameLake",
  "description": "Cómo jugar a Rooftop Scramble, un juego de parkour gratis: cambia de carril, salta, deslízate, gira en las esquinas y usa potenciadores. Con imágenes.",
  "answer": "Para jugar a [Rooftop Scramble](/es/juegos/rooftop-scramble/), **desliza a izquierda o derecha para cambiar de carril, hacia arriba para saltar y hacia abajo para deslizarte** (flechas o WASD en el ordenador). Cada tejado acaba en una esquina: **desliza hacia el giro al acercarte**. Salta vallas y huecos, deslízate bajo barras y ropa tendida, esquiva las cajas y no dejes que te alcance la bandada de palomas. Gana el último que siga corriendo.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Lo básico: tres carriles y una bandada detrás",
      "blocks": [
        {
          "type": "p",
          "text": "[Rooftop Scramble](/es/juegos/rooftop-scramble/) es un juego de parkour y un runner infinito a la vez: hasta 8 corredores compiten por los tejados de la ciudad y no hay meta. Una bandada de palomas persigue a los últimos y acelera a medida que avanza la ronda; a quien alcanza, queda fuera. Gana el último corredor (o, en Dúos, el último equipo) que siga corriendo."
        },
        {
          "type": "ul",
          "items": [
            "**Tres carriles.** Cada tejado tiene carril izquierdo, central y derecho. Casi todos los obstáculos tapan uno o dos, así que siempre hay paso.",
            "**Esquinas.** Cada tejado acaba en una esquina hacia la izquierda o la derecha. Tienes que girar ahí o chocas con la pared.",
            "**Monedas y cajas.** Las monedas compran sudaderas, zapatillas y estelas en Estilos. Una caja amarilla te da un potenciador."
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
                "label": "Tú"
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
                "text": "Salta la valla"
              },
              {
                "lane": 1,
                "d": 9.5,
                "text": "Esquiva las cajas"
              },
              {
                "lane": 0,
                "d": 22,
                "text": "Deslízate bajo la barra"
              },
              {
                "lane": 0,
                "d": 35,
                "text": "Caja de potenciador"
              }
            ]
          },
          "alt": "Un tejado visto desde arriba con tres carriles: una valla a rayas en el carril izquierdo, cajas en el derecho, una barra en el central, monedas a la derecha y una caja de potenciador en el centro. Tu corredor está abajo, en el carril central.",
          "caption": "Lee el tejado que viene: salta la valla a rayas, esquiva las cajas y deslízate bajo la barra amarilla."
        }
      ]
    },
    {
      "heading": "2. Controles: saltar, deslizarse o cambiar de carril",
      "blocks": [
        {
          "type": "p",
          "text": "En el móvil se juega deslizando: izquierda y derecha cambian de carril, arriba salta y abajo te desliza (y te baja rápido si estás en el aire). En el ordenador usa ← → o A D para moverte, ↑, W o Espacio para saltar, y ↓, S o Mayús para deslizarte. Cada obstáculo pide uno de esos movimientos:"
        },
        {
          "type": "table",
          "head": [
            "Lo que hay en el tejado",
            "Qué hacer"
          ],
          "rows": [
            [
              "Valla a rayas (baja)",
              "Saltar"
            ],
            [
              "Barra amarilla, ropa tendida o el cartel giratorio",
              "Deslizarte por debajo"
            ],
            [
              "Cajas, aparatos de aire o una pila de bidones",
              "Cambiar de carril (un salto normal no llega; solo el Doble salto los supera)"
            ],
            [
              "Bidón rodando o el brazo de una turbina",
              "Saltarlo o cambiar de carril"
            ],
            [
              "Hueco entre tejados",
              "Saltar, o usar la tabla o la tirolina (abajo)"
            ],
            [
              "Trampilla o salida de vapor",
              "Saltar por encima (el vapor sale a ritmo, así que también puedes esperar)"
            ],
            [
              "Claraboya de cristal",
              "Deslízate encima para ganar velocidad; si corres, resbalas"
            ]
          ]
        },
        {
          "type": "tip",
          "text": "¿Saltaste un pelín antes de tiempo? El juego guarda la pulsación un instante y salta en cuanto aterrizas, así que dos toques rápidos sirven para una fila de vallas."
        }
      ]
    },
    {
      "heading": "3. Girar en las esquinas",
      "blocks": [
        {
          "type": "p",
          "text": "Cada tejado acaba en una esquina cuadrada con el siguiente tejado hacia la izquierda o la derecha. Desliza (o pulsa) hacia el giro al acercarte. Cuando el giro cuenta, la flecha de la pantalla se pone verde con un ✓. Si deslizas justo en la esquina, giras al momento; si lo haces antes, el giro espera a la esquina. Sales por el mismo carril por el que entraste: izquierda sigue en izquierda, centro en centro y derecha en derecha."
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
                "label": "Tú"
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
                "text": "Desliza a la derecha aquí"
              },
              {
                "lane": 0,
                "d": 9,
                "text": "Aún puedes cambiar de carril"
              }
            ]
          },
          "alt": "Un tejado que acaba en una esquina hacia la derecha. Los últimos 18 metros antes de la esquina están sombreados. Tu corredor va por el carril izquierdo y una línea discontinua sube hasta la esquina y gira a la derecha, siguiendo en el carril izquierdo del siguiente tejado.",
          "caption": "Desliza hacia el giro en cualquier punto de la zona sombreada. Mantienes tu carril al girar."
        },
        {
          "type": "ul",
          "items": [
            "**Aún puedes cambiar de carril al acercarte.** Deslizar hacia el giro te mueve un carril hacia ese lado y además cuenta como giro. En el carril del lado del giro, solo cuenta como giro.",
            "**¿Se te pasó?** Chocas con la pared al final de la esquina, te caes y te levantas mirando hacia donde toca, pero pierdes tiempo y la bandada se acerca."
          ]
        }
      ]
    },
    {
      "heading": "4. Huecos, tablas, tirolinas y bajantes",
      "blocks": [
        {
          "type": "p",
          "text": "Los tejados están separados por huecos que hay que saltar. Algunos tienen una **tabla** en un carril: pasa por encima sin saltar. Los huecos anchos tienen **tirolinas** sobre los dos carriles de fuera: entra en uno de ellos y cruzas rápido; el central no tiene cable, así que caes. Si el tejado de enfrente es más alto, corre hacia la pared y te agarras a la bajante para trepar. Si caes en un hueco, vuelves a subir justo detrás, más lento."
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
                "text": "Salta el hueco"
              },
              {
                "lane": 1,
                "d": 20,
                "text": "Tabla: solo corre"
              },
              {
                "lane": 0,
                "d": 37,
                "text": "Tirolinas por fuera"
              }
            ]
          },
          "alt": "Dos huecos en un tejado. El primero tiene una tabla en el carril derecho y tu corredor saltándolo por el centro. El segundo, más ancho, tiene tirolinas sobre los carriles izquierdo y derecho.",
          "caption": "Salta los huecos o usa la tabla. En los anchos, elige un carril exterior para la tirolina."
        }
      ]
    },
    {
      "heading": "5. Potenciadores, empujones y jugar con amigos",
      "blocks": [
        {
          "type": "p",
          "text": "Pasa por una caja amarilla para conseguir un potenciador. Pulsa E (o toca su botón) para usarlo, o R para dárselo a otro."
        },
        {
          "type": "ul",
          "items": [
            "**Turbo, Escudo burbuja, Doble salto:** un acelerón, un escudo que aguanta un golpe por ti y un segundo salto en el aire que supera lo que otros no pueden.",
            "**Granada pegajosa, Pista de hielo:** se sueltan detrás para que tropiece quien viene.",
            "**Bolsa de pan, Globo de agua:** se lanzan a alguien que va delante. Un anillo rojo marca dónde caerá, así que el objetivo puede cambiar de carril.",
            "**Empujar (Q):** desequilibra al corredor que tienes al lado o justo delante. Si pulsa Q a tiempo, contraataca y el que cae eres tú."
          ]
        },
        {
          "type": "p",
          "text": "Para competir con amigos, toca **Jugar con amigos** y comparte la invitación. Cada uno toca un sitio (en Dúos, los sitios de al lado forman equipo) y el anfitrión empieza la carrera; Hops corre en los sitios libres. ¿Listo? [Juega a Rooftop Scramble](/es/juegos/rooftop-scramble/) o lee los [consejos para carreras de parkour](/es/guias/consejos-carrera-de-parkour/) para empezar a ganar."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cómo se gira en Rooftop Scramble?",
      "Desliza (o pulsa la flecha) hacia el giro al acercarte a una esquina. La flecha se pone verde cuando el giro cuenta, y sales por el mismo carril por el que entraste."
    ],
    [
      "¿Cómo se pasan las cajas y los bidones?",
      "No se saltan: un salto normal se queda corto. Cambia de carril o usa el potenciador Doble salto, cuyo segundo salto llega bastante alto."
    ],
    [
      "¿Qué pasa si caes en un hueco?",
      "Vuelves a subir justo pasado el hueco, pero pierdes tiempo y la bandada se acerca. Con el Escudo burbuja, en cambio, rebotas hacia fuera."
    ],
    [
      "¿Se puede jugar a Rooftop Scramble con teclado?",
      "Sí. Usa ← → o A D para moverte y girar, ↑, W o Espacio para saltar, ↓, S o Mayús para deslizarte, Q para empujar, E para usar un potenciador y R para darlo."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "dinosaur-game-high-score-tips",
    "how-to-drift"
  ]
};

export default article;
