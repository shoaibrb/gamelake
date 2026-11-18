import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-solve-star-battle",
  "slug": "como-resolver-star-battle",
  "game": "starbattle",
  "title": "Cómo resolver Star Battle: reglas y 5 técnicas",
  "seoTitle": "Cómo resolver Star Battle: reglas y trucos | GameLake",
  "description": "Reglas de Star Battle y las cinco técnicas que resuelven cualquier puzle: casillas únicas, estrellas que se tocan, cuñas y el truco de las líneas.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "related": [
    "logic-puzzles-for-adults",
    "how-to-solve-nonograms",
    "sudoku-when-stuck"
  ],
  "answer": "Para resolver Star Battle, pon **una estrella en cada fila, cada columna y cada zona de color**, y no dejes que dos estrellas se **toquen**, ni siquiera en una esquina. Empieza por la **zona más pequeña**, marca con un punto cada casilla que descarta una estrella y busca grupos a los que **solo les queda una casilla libre**. Cuando se acaben, busca una casilla que **bloquearía cualquiera de las casillas libres de una zona** y márcala con un punto.",
  "sections": [
    {
      "heading": "Las reglas",
      "blocks": [
        {
          "type": "p",
          "text": "Star Battle es una cuadrícula dividida en zonas de colores. En las cuadrículas de GameLake (6×6 en **Fácil**, 8×8 en **Medio**, 10×10 en **Difícil**) colocas una estrella:"
        },
        {
          "type": "ul",
          "items": [
            "en cada **fila**,",
            "en cada **columna**,",
            "en cada **zona** (cada color),",
            "y dos estrellas no pueden **tocarse**, ni de lado ni en diagonal."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0",
              "2,2",
              "3,4",
              "4,1",
              "5,3"
            ]
          },
          "alt": "Una cuadrícula de Star Battle de 6×6 resuelta, con seis colores de vidriera y una estrella dorada en cada fila, columna y zona; ninguna estrella se toca.",
          "caption": "Una cuadrícula de 6×6 resuelta: una estrella por fila, columna y color, y ninguna se toca."
        },
        {
          "type": "p",
          "text": "Cada puzle tiene una única solución y se resuelve solo con lógica, así que nunca hace falta adivinar. Toca una casilla una vez para poner un **punto** (aquí no hay estrella) y dos veces para una **estrella**; arrastra para pintar puntos."
        }
      ]
    },
    {
      "heading": "1. Empieza por la zona más pequeña",
      "blocks": [
        {
          "type": "p",
          "text": "Una zona de una sola casilla tiene que llevar la estrella. Una zona de dos o tres casillas en línea deja muy pocas opciones. Los puzles se abren siempre por las zonas pequeñas."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "ring": [
              "0,5"
            ],
            "focus": "a"
          },
          "alt": "La misma cuadrícula con solo la zona de una casilla de la esquina superior derecha iluminada; esa casilla está rodeada con un círculo dorado.",
          "caption": "La zona de arriba a la derecha es una sola casilla, así que la estrella va ahí."
        }
      ]
    },
    {
      "heading": "2. Marca con puntos alrededor de cada estrella",
      "blocks": [
        {
          "type": "p",
          "text": "En cuanto coloques una estrella, marca con un punto **su fila, su columna, su zona y las ocho casillas de alrededor**. De este paso salen casi todos los errores, así que hazlo siempre: los puntos son los que hacen aparecer la siguiente estrella."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,4",
              "1,5",
              "2,5",
              "3,5",
              "4,5",
              "5,5"
            ]
          },
          "alt": "Una estrella en la esquina superior derecha con puntos en toda la fila de arriba, en toda la columna de la derecha y en las casillas junto a la estrella.",
          "caption": "Una estrella descarta su fila, su columna y sus vecinas."
        }
      ]
    },
    {
      "heading": "3. Busca casillas únicas",
      "blocks": [
        {
          "type": "p",
          "text": "Después de los puntos, revisa cada fila, columna y zona: si alguna **no tiene estrella y solo le queda una casilla libre**, la estrella va ahí. En las cuadrículas fáciles, casi todo el puzle son puntos y casillas únicas, una detrás de otra."
        }
      ]
    },
    {
      "heading": "4. La cuña: casillas que bloquea cualquier opción",
      "blocks": [
        {
          "type": "p",
          "text": "Si todas las casillas libres de una zona (o de una fila, o de una columna) **tocan la misma casilla exterior**, esa casilla no puede ser una estrella: vaya donde vaya la estrella, la tocaría. Márcala con un punto."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,1",
              "1,2",
              "1,3",
              "1,4",
              "1,5",
              "2,0",
              "2,1",
              "2,5",
              "3,0",
              "3,5",
              "4,0",
              "4,5",
              "5,0",
              "5,5"
            ],
            "ring": [
              "4,2"
            ],
            "lines": [
              "c1"
            ]
          },
          "alt": "A la segunda columna le quedan tres casillas libres en su mitad inferior; la casilla de su derecha en la quinta fila está rodeada con un círculo dorado porque las tres la tocan.",
          "caption": "La columna 2 tiene tres casillas libres y todas tocan la casilla marcada con el círculo, así que lleva un punto."
        },
        {
          "type": "tip",
          "text": "Las cuñas son más habituales junto a zonas largas y estrechas y en las últimas casillas libres de una fila: empieza mirando ahí."
        }
      ]
    },
    {
      "heading": "5. El truco de las líneas: k zonas en k filas",
      "blocks": [
        {
          "type": "p",
          "text": "Si dos zonas caben por completo en las **mismas dos filas**, las estrellas de esas dos filas tienen que ser de esas zonas. Así que todas las demás casillas de esas filas llevan un punto. Lo mismo vale con tres zonas en tres filas y con columnas."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbaaaaa",
              "bbbbbada",
              "cbbeeadd",
              "eeeeeeed",
              "ffeeeeeh",
              "gfffeeeh",
              "ggfffffh",
              "gggfffhh"
            ],
            "stars": [
              "2,0"
            ],
            "dots": [
              "0,0",
              "0,3",
              "0,7",
              "1,0",
              "1,1",
              "1,7",
              "2,1",
              "2,2",
              "2,3",
              "2,4",
              "2,5",
              "2,6",
              "2,7",
              "3,0",
              "3,1",
              "3,6",
              "4,0",
              "4,6",
              "5,0",
              "6,0",
              "6,2",
              "7,0"
            ],
            "ring": [
              "1,6"
            ],
            "focus": "ab",
            "lines": [
              "r0",
              "r1"
            ]
          },
          "alt": "Una cuadrícula de 8×8 en la que dos zonas están solo en las dos filas de arriba; esas filas están iluminadas y una casilla de otra zona en la segunda fila está rodeada con un círculo.",
          "caption": "Las zonas a y b solo llegan a las dos filas de arriba, así que la casilla marcada de otra zona lleva un punto."
        },
        {
          "type": "p",
          "text": "Es la técnica que abre la mayoría de las cuadrículas de nivel **Medio** y **Difícil**. Cuenta las filas libres de las zonas cercanas a un borde; cuando las cuentas coinciden, marca con un punto el resto."
        }
      ]
    },
    {
      "heading": "¿Atascado? Usa Enséñame",
      "blocks": [
        {
          "type": "p",
          "text": "En [Star Battle](/es/juegos/star-battle/), Hops te señala el siguiente paso lógico: toca **Enséñame** y las casillas se iluminan con el motivo (una casilla única, una cuña o el truco de las líneas). Cada día hay una cuadrícula nueva en **Puzle del día**."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuántas estrellas van en cada fila en Star Battle?",
      "En las cuadrículas de GameLake, una estrella por fila, por columna y por zona. Las cuadrículas más grandes de competición (10×10 o más) suelen usar dos estrellas por fila, columna y zona, con las mismas reglas."
    ],
    [
      "¿Pueden tocarse las estrellas en diagonal?",
      "No. Dos estrellas no pueden estar pegadas en ninguna dirección, diagonales incluidas."
    ],
    [
      "¿Hace falta adivinar alguna vez?",
      "No. Cada puzle tiene una solución a la que se llega solo con lógica: casillas únicas, puntos alrededor de las estrellas, cuñas y el truco de las líneas."
    ],
    [
      "¿Cuál es el tamaño más difícil de Star Battle?",
      "En GameLake, el nivel Difícil es de 10×10 con diez zonas. Las cuadrículas más grandes exigen el truco de las líneas con tres o cuatro zonas a la vez."
    ]
  ]
};

export default article;
