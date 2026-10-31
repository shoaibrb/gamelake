import type { TranslatedArticle } from "../types";

const scene = {
  cols: 10,
  rows: 10,
  body: ["5,5", "4,5", "3,5", "3,6", "3,7", "4,7"],
  food: [
    { at: "8,5", kind: "apple" as const },
    { at: "2,2", kind: "berry" as const },
  ],
};

const article: TranslatedArticle = {
  source: "snake-game-history",
  slug: "historia-juego-serpiente",
  game: "snake",
  title: "El juego de la serpiente (Snake): historia y cómo se juega",
  seoTitle: "El juego de la serpiente: historia y cómo jugar | GameLake",
  description:
    "Cómo se juega a Snake y de dónde viene: el arcade Blockade de 1976, las versiones para ordenador y el juego del móvil Nokia que lo hizo famoso.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En Snake diriges una línea que crece cada vez que come, y la partida termina cuando choca consigo misma (o con una pared). La idea se remonta al juego arcade de 1976 **Blockade**, y se hizo famosa en todo el mundo después de que **Taneli Armanto** programara Snake para Nokia en 1997; apareció por primera vez en el teléfono **Nokia 6110**.",
  sections: [
    {
      heading: "Cómo se juega a Snake",
      blocks: [
        {
          type: "ol",
          items: [
            "**La serpiente no para de moverse** sola, casilla a casilla. Solo puedes cambiar su dirección: arriba, abajo, izquierda o derecha.",
            "**Come la comida** que aparece en el tablero. Cada bocado alarga la serpiente y suma puntos, y aparece comida nueva en otro sitio.",
            "**No te muerdas la cola.** Si la cabeza choca con cualquier parte del cuerpo, se acaba la partida.",
            "**Cuidado con los bordes.** En algunas versiones hay paredes que terminan la partida; en otras puedes salir por un lado y volver a entrar por el contrario.",
            "**El objetivo** es una puntuación alta, o una serpiente larga. Cuanto más larga es, menos sitio tienes para moverte.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "snake", ...scene },
          alt: "Un pequeño tablero de color lago. Una serpiente verde de seis casillas se enrosca desde abajo a la izquierda con la cabeza mirando a la derecha, hacia una manzana roja. Un racimo de bayas naranjas está arriba a la izquierda.",
          caption:
            "El Snake de GameLake: lleva la cabeza hasta la manzana y no te acerques a tu propia cola.",
        },
      ],
    },
    {
      heading: "De dónde viene Snake",
      blocks: [
        {
          type: "p",
          text: "Snake no lo inventó una sola persona para una sola máquina. Surgió de una familia de juegos arcade y de ordenador a lo largo de unos veinte años, antes de que una versión para móvil lo convirtiera en uno de los juegos más jugados del mundo.",
        },
        {
          type: "table",
          head: ["Año", "Juego", "Qué aportó"],
          rows: [
            [
              "1976",
              "Blockade (Gremlin, arcade)",
              "Dos jugadores dirigen cada uno una línea que deja un rastro sólido. Pierde el primero que choca contra un rastro.",
            ],
            [
              "1977",
              "Surround (Atari, consola doméstica)",
              "La misma idea del rastro para dos jugadores, en una consola doméstica.",
            ],
            [
              "1978",
              "Worm (Peter Trefonas)",
              "La primera versión conocida para un ordenador personal.",
            ],
            [
              "1982",
              "Nibbler (arcade)",
              "Un solo jugador guía a una serpiente por un laberinto estrecho.",
            ],
            [
              "1991",
              "Nibbles (QBasic)",
              "Se incluyó durante un tiempo con MS-DOS como programa de ejemplo, así que venía en muchísimos PC.",
            ],
            [
              "1997",
              "Snake (Nokia)",
              "Programado por Taneli Armanto y presentado por primera vez en el teléfono Nokia 6110.",
            ],
            [
              "2000",
              "Snake II (Nokia)",
              "Venía en teléfonos Nokia posteriores en blanco y negro, como el 3310.",
            ],
          ],
        },
        {
          type: "p",
          text: "Fíjate en el cambio. Los primeros juegos eran duelos: cada línea dejaba un rastro permanente y tenías que hacer chocar a tu rival. La versión para un jugador, en la que la serpiente crece al comer y tu propio cuerpo se convierte en el obstáculo, es la que se quedó.",
        },
      ],
    },
    {
      heading: "Por qué se hizo tan famosa la versión del móvil",
      blocks: [
        {
          type: "p",
          text: "El Snake de Nokia venía de serie en el teléfono, así que millones de personas se encontraron un juego en el bolsillo sin comprar ni descargar nada. Encajaba a la perfección con el aparato: una pantalla pequeña en blanco y negro, unas pocas teclas numéricas para dirigir y partidas lo bastante cortas para jugar mientras esperabas el autobús. Las puntuaciones eran fáciles de comparar, así que los amigos competían por batir el récord de los demás.",
        },
        {
          type: "p",
          text: "Esa sencillez es la razón de que Snake siga resultando familiar a gente que nunca ha jugado a un arcade. Desde entonces ha aparecido en todas partes, desde juegos de navegador hasta versiones multijugador online en las que las serpientes de muchos jugadores comparten una misma arena.",
        },
      ],
    },
    {
      heading: "Qué cambia de un Snake a otro",
      blocks: [
        {
          type: "p",
          text: "Lo esencial nunca cambia: dirigir, comer, crecer y no chocar. Pero las versiones se diferencian en algunas cosas, y vale la pena comprobar con qué reglas juegas antes de empezar:",
        },
        {
          type: "ul",
          items: [
            "**Paredes o bordes que se atraviesan.** En algunos tableros el borde termina la partida; en otros la serpiente sale por el lado contrario.",
            "**Velocidad.** Algunas versiones mantienen una sola velocidad; muchas aceleran a medida que la serpiente crece o te dejan elegir nivel.",
            "**Comida extra.** Comida especial que vale más puntos pero desaparece a los pocos segundos.",
            "**Obstáculos.** Las versiones con laberinto, como el arcade Nibbler, añaden paredes dentro del tablero.",
          ],
        },
      ],
    },
    {
      heading: "El aspecto clásico de GameLake",
      blocks: [
        {
          type: "p",
          text: "Normalmente, el Snake de GameLake nada por un lago pintado comiendo manzanas, bayas y lotos dorados. Activa el **Aspecto clásico** y cambia a un homenaje a aquellas pantallas de móvil antiguas: un fondo gris verdoso, una serpiente de píxeles cuadrados oscuros, comida en pixel art y una serpiente que parpadea unas cuantas veces después de chocar, como en los teléfonos de antes. Las reglas y la puntuación no cambian, solo el aspecto.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "snake", ...scene },
              alt: "El aspecto del lago: una serpiente verde sobre agua azul verdosa, con una manzana roja y bayas naranjas sobre pequeños nenúfares.",
              caption: "El aspecto del lago.",
            },
            {
              diagram: { kind: "snake", ...scene, classic: true },
              alt: "La misma posición con el aspecto clásico: una serpiente de píxeles oscuros sobre una pantalla gris verdosa, con la comida dibujada como pequeñas formas de píxeles.",
              caption: "El mismo momento con el aspecto clásico.",
            },
          ],
        },
      ],
    },
    {
      heading: "Jugar a Snake en GameLake",
      blocks: [
        {
          type: "table",
          head: ["Velocidad", "Bordes", "Puntos por bocado"],
          rows: [
            ["Fácil", "Se atraviesan hasta el otro lado", "×1"],
            ["Medio", "Se atraviesan, más rápido", "×2"],
            ["Difícil", "Paredes sólidas, lo más rápido", "×3"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Tablero:** 15×15 casillas. La serpiente empieza con 3 casillas de largo y acelera un poco a medida que crece.",
            "**Comida:** las manzanas y las bayas valen 10 puntos y añaden una casilla. Un loto dorado vale 50, añade tres casillas y desaparece a los siete segundos más o menos.",
            "**Combos:** vuelve a comer antes de 3,5 segundos para subir el multiplicador, hasta ×5.",
            "**Controles:** desliza el dedo, usa las flechas o W, A, S, D, o toca la cruceta de la pantalla. La barra espaciadora pausa.",
            "**Estrellas:** llega a una longitud de 10 para una estrella (una victoria), de 18 para dos y de 30 para tres.",
          ],
        },
      ],
    },
    {
      heading: "Consejos para tus primeras partidas",
      blocks: [
        {
          type: "ul",
          items: [
            "Empieza en Fácil, donde la serpiente va más lenta y los bordes se atraviesan.",
            "Ve por los bordes y deja libre el centro del tablero.",
            "Decide tu giro unas casillas antes de llegar a la comida.",
            "No te metas en un espacio más pequeño que tu serpiente.",
          ],
        },
        {
          type: "p",
          text: "Para ver todos los trucos, incluidos perseguir la cola y la ruta en zigzag, lee [cómo ganar en Snake](/es/guias/como-ganar-snake/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Quién inventó el juego de la serpiente?",
      "Nadie en concreto. La idea empezó con el arcade Blockade de Gremlin, de 1976. La famosa versión para móvil la programó Taneli Armanto en Nokia en 1997.",
    ],
    [
      "¿Cuál fue el primer móvil con Snake?",
      "El Nokia 6110, que estrenó Snake en 1997. Teléfonos Nokia posteriores, como el 3310, llevaban Snake II.",
    ],
    [
      "¿Qué pasa cuando la serpiente choca con la pared?",
      "Depende de la versión. En algunas se acaba la partida; en otras la serpiente sale por el lado contrario. En GameLake, en Fácil y Medio los bordes se atraviesan y en Difícil hay paredes sólidas.",
    ],
    [
      "¿Por qué la serpiente se hace más larga?",
      "Cada bocado de comida añade longitud, y en eso consiste el reto: cuanto más larga es la serpiente, menos espacio libre tienes, hasta que un giro equivocado termina la partida.",
    ],
    [
      "¿Puedo jugar al Snake de estilo antiguo en GameLake?",
      "Sí. Activa el Aspecto clásico para ver una serpiente de píxeles en una pantalla verdosa como la de los móviles de antes. Las reglas no cambian.",
    ],
  ],
  related: [
    "how-to-beat-the-snake-game",
    "how-to-win-2048",
    "minesweeper-rules-and-history",
  ],
};

export default article;
