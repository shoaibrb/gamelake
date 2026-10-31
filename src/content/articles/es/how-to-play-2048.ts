import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-2048",
  slug: "como-jugar-2048",
  game: "2048",
  title: "Cómo jugar a 2048: reglas para principiantes",
  seoTitle: "Cómo jugar a 2048: reglas para principiantes | GameLake",
  description:
    "Reglas de 2048 fáciles: cómo se deslizan y se unen las fichas, cómo se puntúa, cuándo termina la partida y un plan sencillo para tu primera victoria.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "2048 se juega en una cuadrícula de 4×4 con fichas numeradas. Desliza (o pulsa una flecha) y **todas las fichas se mueven** lo más lejos posible hacia ese lado; dos fichas con el **mismo número** que chocan se unen en una sola que vale su suma. Después de cada movimiento aparece un 2 o un 4 nuevo. Consigue una **ficha de 2048** para ganar; la partida termina cuando el tablero está lleno y no se puede unir nada.",
  sections: [
    {
      heading: "Las reglas de 2048, paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "**El tablero** empieza con dos fichas, cada una un 2 o un 4, en una cuadrícula de 4×4.",
            "**Desliza** hacia arriba, abajo, la izquierda o la derecha. Todas las fichas del tablero se mueven hacia ese lado hasta chocar con el borde o con otra ficha.",
            "**Unir:** cuando dos fichas con el mismo número chocan, se convierten en una ficha que vale el doble. 2 y 2 hacen 4, 4 y 4 hacen 8, y así hasta 2048.",
            "**Una ficha nueva** (un 2 o, de vez en cuando, un 4) aparece en una casilla vacía al azar después de cada movimiento que cambia el tablero. Un deslizamiento que no mueve nada no cuenta.",
            "**Ganas** cuando consigues una ficha de 2048. Puedes seguir jugando para conseguir una ficha mayor y más puntos.",
            "**Pierdes** cuando todas las casillas están llenas y no hay dos fichas vecinas iguales, así que ningún deslizamiento puede cambiar nada.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 0, 0, 2],
              [0, 0, 0, 0],
              [0, 4, 0, 0],
              [0, 0, 0, 4],
            ],
            good: ["0,0", "0,3"],
          },
          alt: "Un tablero de 4 por 4 con un 2 en cada esquina de arriba y dos 4 más abajo. Los dos 2 están rodeados.",
          caption:
            "Si deslizas a la izquierda o a la derecha, los dos 2 se juntan y se unen en un 4.",
        },
      ],
    },
    {
      heading: "Cómo se deslizan y se unen las fichas",
      blocks: [
        {
          type: "p",
          text: "Casi todos los principiantes entienden la idea básica enseguida. Estos tres detalles son los que despistan:",
        },
        {
          type: "ul",
          items: [
            "**Una ficha solo se une una vez por movimiento.** Cuatro 2 en fila se convierten en dos 4, no en un 8. Los dos 4 nuevos pueden unirse en tu siguiente deslizamiento.",
            "**Se unen primero las fichas más cercanas a la pared hacia la que deslizas.** En una fila de tres 8 deslizada a la izquierda, se unen los dos 8 de la izquierda y el tercero se desliza a su lado.",
            "**Una ficha recién unida no vuelve a unirse en el mismo movimiento,** aunque caiga junto a una ficha igual. 2, 2, 4 deslizado a la izquierda queda 4, 4, no 8.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [2, 2, 2, 2],
                  [4, 0, 4, 8],
                  [2, 2, 4, 0],
                  [0, 8, 8, 8],
                ],
                swipe: "left",
              },
              alt: "Antes de deslizar. Fila uno: 2, 2, 2, 2. Fila dos: 4, vacía, 4, 8. Fila tres: 2, 2, 4, vacía. Fila cuatro: vacía, 8, 8, 8.",
              caption: "Cuatro filas antes de deslizar a la izquierda...",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [4, 4, 0, 0],
                  [8, 8, 0, 0],
                  [4, 4, 0, 0],
                  [16, 8, 0, 0],
                ],
              },
              alt: "Después de deslizar. Fila uno: 4, 4. Fila dos: 8, 8. Fila tres: 4, 4. Fila cuatro: 16, 8.",
              caption:
                "...y después (antes de que aparezca la ficha nueva). Cada ficha se unió como mucho una vez.",
            },
          ],
        },
      ],
    },
    {
      heading: "Cómo se puntúa",
      blocks: [
        {
          type: "p",
          text: "Cada unión suma a tu puntuación el valor de la ficha nueva. Unir dos 2 da 4 puntos, dos 64 dan 128 y la última pareja de 1024 da 2048. Deslizar sin unir no da puntos. Como cada ficha grande se construye con muchas uniones más pequeñas, una ficha de 2048 hecha a partir de 2 te ha dado unos 20 000 puntos por el camino.",
        },
        {
          type: "p",
          text: "GameLake guarda tu **récord** en cada modo, para que veas si vas mejorando.",
        },
      ],
    },
    {
      heading: "¿Cuándo termina la partida?",
      blocks: [
        {
          type: "p",
          text: "La partida no se acaba solo porque el tablero esté lleno. Mientras dos fichas que se tocan (una al lado de otra o una encima de otra) tengan el mismo número, un deslizamiento puede unirlas y liberar una casilla. Solo termina cuando el tablero está lleno **y** no hay vecinas iguales.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 4, 2, 4],
              [4, 2, 4, 2],
              [2, 4, 2, 4],
              [4, 2, 4, 2],
            ],
          },
          alt: "Un tablero lleno en el que los 2 y los 4 se alternan como un tablero de ajedrez, así que no hay dos fichas vecinas iguales.",
          caption:
            "Fin de la partida: todas las casillas están llenas y no hay dos fichas vecinas iguales, así que no se puede mover nada.",
        },
      ],
    },
    {
      heading: "Un plan sencillo para tu primera victoria",
      blocks: [
        {
          type: "p",
          text: "Deslizando al azar, lo normal es acabar con una ficha máxima de 128 o 256. Este plan para principiantes lleva a la mayoría mucho más lejos:",
        },
        {
          type: "ol",
          items: [
            "**Elige una esquina** (por ejemplo, abajo a la izquierda) e intenta mantener ahí tu ficha más grande toda la partida.",
            "**Desliza casi siempre en dos direcciones**, abajo e izquierda para esa esquina. Usa la derecha cuando te atasques, y arriba solo cuando nada más se mueva.",
            "**Mantén llena la fila de abajo** para que tus fichas grandes no se salgan de su sitio.",
            "**Ordena las fichas** desde la esquina: 256, 128, 64, 32... para que una unión al final pueda desatar una cadena de uniones.",
          ],
        },
        {
          type: "p",
          text: "Esa es la estrategia de la esquina en pocas palabras. Nuestra guía completa, [cómo ganar en 2048](/es/guias/como-ganar-2048/), explica la cadena en serpiente, los movimientos que hay que evitar y cómo recuperarte cuando tu ficha grande se sale de la esquina.",
        },
      ],
    },
    {
      heading: "Errores típicos de principiante",
      blocks: [
        {
          type: "ul",
          items: [
            "**Unir todo lo que ves.** Una unión en el centro del tablero sienta bien, pero a menudo desordena tus fichas. Pregúntate si ayuda a tu esquina.",
            "**Usar las cuatro direcciones por igual.** Así tu ficha más grande se pasea por el tablero y las fichas nuevas acaban atrapadas detrás de ella.",
            "**Olvidar que las fichas nuevas llenan huecos.** Cada deslizamiento añade una ficha, así que un movimiento que abre un hueco junto a tu ficha grande invita a que caiga un 2 ahí.",
            "**Ir con prisa.** El tablero puede parecer tranquilo y llenarse en unos pocos deslizamientos. Ve más despacio cuando estén ocupadas más de la mitad de las casillas.",
          ],
        },
      ],
    },
    {
      heading: "Jugar a 2048 en GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Tablero", "Deshacer"],
          rows: [
            ["Fácil", "5×5", "Sí, tu último movimiento"],
            ["Medio", "4×4 (el tamaño clásico)", "Sí, tu último movimiento"],
            ["Difícil", "4×4", "No"],
            ["Diario", "4×4", "No"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Controles:** desliza el dedo en el móvil o la tableta; en el ordenador usa las flechas o W, A, S, D.",
            "**Diario:** a todo el mundo le salen las mismas fichas nuevas en los mismos sitios, así que las puntuaciones diarias son una carrera justa. Cambia a medianoche.",
            "**Seguir:** después de conseguir 2048, sigue a por 4096 o empieza una partida nueva.",
            "**Aspecto clásico:** cambia a las fichas beis del juego web original.",
          ],
        },
      ],
    },
    {
      heading: "De dónde viene 2048",
      blocks: [
        {
          type: "p",
          text: "2048 lo creó el desarrollador web italiano **Gabriele Cirulli** y lo publicó gratis en la web en **marzo de 2014**. Era una variante de rompecabezas de números deslizantes anteriores y, como su código era abierto, salieron muchas otras versiones. La cuadrícula de 4×4, los 2 y los 4 y el objetivo de llegar a 2048 vienen de aquel original.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es el objetivo de 2048?",
      "Deslizar y unir fichas iguales hasta conseguir una ficha de 2048. Después puedes seguir jugando para hacer más puntos.",
    ],
    [
      "¿Cómo se unen las fichas en 2048?",
      "Cuando dos fichas con el mismo número chocan al deslizar, se combinan en una sola ficha que vale su suma. Cada ficha solo puede unirse una vez por movimiento.",
    ],
    [
      "¿Por qué ha salido un 4 en lugar de un 2?",
      "Las fichas nuevas suelen ser 2, pero de vez en cuando sale un 4. En GameLake pasa con más o menos una de cada diez fichas nuevas.",
    ],
    [
      "¿Cuándo se acaba la partida de 2048?",
      "Cuando todas las casillas están llenas y no hay dos fichas vecinas con el mismo número, así que ningún deslizamiento puede cambiar el tablero.",
    ],
    [
      "¿2048 es un juego de suerte o de habilidad?",
      "Las dos cosas. Dónde aparecen las fichas nuevas es azar, pero cómo ordenas el tablero decide la mayoría de partidas. Una estrategia de esquina constante gana muchas más veces que deslizar al azar.",
    ],
  ],
  related: ["how-to-win-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
