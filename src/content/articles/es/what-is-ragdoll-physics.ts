import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-ragdoll-physics",
  "slug": "que-es-la-fisica-ragdoll",
  "game": "stickragdoll",
  "title": "Física ragdoll: qué es y cómo la usan los juegos",
  "seoTitle": "Qué es la física ragdoll y cómo funciona | GameLake",
  "description": "La física ragdoll hace que los personajes caigan y rueden como muñecos de trapo. Qué es, cómo funciona (puntos unidos por palos) y su historia.",
  "answer": "La **física ragdoll** anima a los personajes con una simulación física en lugar de animaciones hechas a mano: el cuerpo es un conjunto de **puntos (articulaciones) unidos por palos (huesos)** y, al recibir un golpe, cae, se dobla y rueda como un muñeco de trapo. Se usa en caídas y K.O. de muchos juegos, entre ellos el juego de peleas de stickman [Ragdoll Ruckus](/es/juegos/juego-de-pelea-stickman/).",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Qué es la física ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Normalmente un personaje se mueve con animaciones preparadas. Con física ragdoll, el ordenador simula el cuerpo como un muñeco articulado con gravedad y choques, así que cada caída es distinta: los brazos se balancean, las piernas se doblan y el cuerpo resbala por el suelo según cómo le hayan dado. Empezó para mostrar personajes noqueados y hoy se usa en tropiezos, lanzamientos y juegos enteros basados en cuerpos blanditos."
        }
      ]
    },
    {
      "heading": "2. Cómo funciona: puntos y palos",
      "blocks": [
        {
          "type": "p",
          "text": "Un ragdoll sencillo es un esqueleto de puntos unidos por palos de longitud fija. En cada paso del juego:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Kuro",
                "b": null,
                "steps": [
                  {
                    "s": 0.2
                  }
                ],
                "skeleton": true,
                "tag": "1",
                "label": "El esqueleto"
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
                    "s": 0.3,
                    "ghost": true
                  },
                  {
                    "s": 0.15,
                    "ghost": true
                  },
                  {
                    "s": 0.15
                  }
                ],
                "tag": "2",
                "label": "Ragdoll al lanzarlo"
              }
            ]
          },
          "alt": "Dos imágenes de Ragdoll Ruckus. 1: Kuro con su esqueleto dibujado encima en verde lima: 11 articulaciones (cabeza, cuello, cadera, codos, manos, rodillas, pies) unidas por 10 palos. 2: Juno lanza a Ronin y unas estelas muestran su cuerpo rodando sin fuerza por el aire.",
          "caption": "Los luchadores de Ragdoll Ruckus son 11 puntos y 10 palos; al ser lanzados o noqueados pasan a ragdoll completo."
        },
        {
          "type": "ol",
          "items": [
            "**Mueve cada punto.** Cada punto conserva la velocidad que llevaba y la gravedad tira de él (es la integración de Verlet).",
            "**Corrige los palos.** Los puntos que se han separado o juntado de más vuelven a su distancia, varias veces, para que el cuerpo no se deshaga.",
            "**Choca con el mundo.** Los puntos que se han metido en el suelo o en una pared salen hacia fuera, con algo de rozamiento.",
            "**Dibújalo.** La forma del personaje se dibuja alrededor de los puntos."
          ]
        }
      ]
    },
    {
      "heading": "3. Un poco de historia",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Año",
            "Hito"
          ],
          "rows": [
            [
              "1998",
              "Jurassic Park: Trespasser suele citarse como el primer juego con física ragdoll"
            ],
            [
              "2000",
              "Hitman: Codename 47 usa puntos y palos con integración de Verlet"
            ],
            [
              "2001",
              "Thomas Jakobsen explica la técnica en su charla «Advanced Character Physics»"
            ],
            [
              "Años 2000",
              "Los motores de física convierten el ragdoll en lo normal para los K.O. en juegos de acción"
            ],
            [
              "2008",
              "Se mezclan animación y física: los personajes intentan frenar la caída («ragdolls activos»)"
            ],
            [
              "Hoy",
              "Hay juegos enteros basados en ragdolls blanditos y graciosos, de peleas de stickman a juegos de fiesta"
            ]
          ]
        }
      ]
    },
    {
      "heading": "4. Los ragdolls en Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "[Ragdoll Ruckus](/es/juegos/juego-de-pelea-stickman/) mezcla los dos tipos de movimiento:"
        },
        {
          "type": "ul",
          "items": [
            "**Los golpes tienen poses.** Manos y pies se colocan en cada puñetazo o patada y rodillas y codos se calculan solos, así los ataques son rápidos y se leen bien.",
            "**Los impactos son física.** Los retrocesos, los rebotes en la pared y los lanzamientos empujan los puntos, así que no hay dos caídas iguales.",
            "**Los K.O. y los lanzamientos son ragdoll completo.** Los 11 puntos y 10 palos se simulan 120 veces por segundo, con cinco pasadas por paso, hasta que el cuerpo se queda quieto."
          ]
        }
      ]
    },
    {
      "heading": "5. Por qué los ragdolls hacen tanta gracia",
      "blocks": [
        {
          "type": "p",
          "text": "Los ragdolls son imprevisibles: el mismo golpe puede mandar un cuerpo dando volteretas o doblarlo por la mitad. Esa sorpresa, más un retroceso exagerado, es lo que hace tan populares los juegos de stickman ragdoll. Pruébalo tú: lanza a alguien contra una pared en [Ragdoll Ruckus](/es/juegos/juego-de-pelea-stickman/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Qué significa ragdoll en los videojuegos?",
      "Un ragdoll es un personaje cuyo cuerpo mueve una simulación física en lugar de una animación, así que se queda flojo y rueda como un muñeco de trapo al caer o quedar K.O."
    ],
    [
      "¿Cuál fue el primer juego con física ragdoll?",
      "Los ragdolls llegaron a finales de los 90: una aventura de dinosaurios de 1998 suele citarse como la primera y un juego de sigilo de 2000 popularizó el método de puntos y palos. Los dos están en la tabla de historia."
    ],
    [
      "¿Qué es un ragdoll activo?",
      "Un ragdoll que sigue movido por la física pero también intenta moverse por sí mismo, por ejemplo mantener el equilibrio o poner los brazos al caer."
    ],
    [
      "¿Ragdoll Ruckus es gratis?",
      "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-a-parry",
    "what-is-drifting"
  ]
};

export default article;
