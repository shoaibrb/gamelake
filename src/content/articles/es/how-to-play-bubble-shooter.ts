import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "como-jugar-bubble-shooter",
  game: "bubbleshooter",
  title: "Cómo jugar a Bubble Shooter: reglas y consejos",
  seoTitle: "Cómo jugar a Bubble Shooter: reglas y consejos | GameLake",
  description:
    "Reglas de Bubble Shooter para principiantes: apuntar, juntar tres, burbujas que caen y cestos, objetivos, burbujas especiales, potenciadores y estrellas.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "En Bubble Shooter apuntas con un lanzador desde la parte de abajo de la pantalla y disparas burbujas de colores hacia el tablero. Una burbuja se pega donde toca y, cuando se junta con **tres o más del mismo color**, explotan. Las burbujas que se quedan sin nada que las sujete **caen** en cestos de puntos y dan puntos extra. Cada nivel te da **disparos limitados** y un **objetivo**: limpiar el tablero, liberar a las tortuguitas atrapadas, tirar cierto número de burbujas o lograr una puntuación.",
  sections: [
    {
      heading: "El objetivo",
      blocks: [
        {
          type: "p",
          text: "Un tablero de burbujas cuelga de la parte de arriba de la pantalla, y cada nivel te dice qué hacer con él. La idea viene del arcade Puzzle Bobble de 1994, y desde entonces han salido infinidad de versiones. Esta guía explica las reglas del [Bubble Shooter de GameLake](/es/juegos/bubble-shooter/), que se juega en un tablero azul medianoche y tranquilo con niveles sin fin. El objetivo y los disparos restantes se ven arriba:",
        },
        {
          type: "ul",
          items: [
            "**Limpia el tablero:** explota o tira todas las burbujas.",
            "**Libera las tortugas:** hay tortuguitas atrapadas en burbujas. Haz caer cada una cortando lo que la sostiene.",
            "**Tira burbujas:** suelta un número concreto de burbujas.",
            "**Logra puntos:** llega a la puntuación indicada antes de quedarte sin disparos.",
          ],
        },
        {
          type: "p",
          text: "Limpiar todo el tablero siempre gana, sea cual sea el objetivo. Pierdes el nivel si te quedas antes sin disparos o si una burbuja acaba por debajo de la línea cerca del lanzador. Los disparos que te queden al ganar dan un bonus.",
        },
      ],
    },
    {
      heading: "Apuntar y disparar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Apunta** arrastrando en cualquier parte por encima del lanzador. Una línea de puntos muestra por dónde irá la burbuja.",
            "**Dispara** al soltar. En pantallas táctiles también puedes deslizar el dedo de lado a lado por la franja de abajo del todo y soltar ahí, así el pulgar nunca tapa la línea de mira. En el ordenador, apunta con las flechas y dispara con la barra espaciadora.",
            "**Rebota** los disparos en las paredes laterales para llegar a burbujas a las que no das de frente. La línea de mira muestra el rebote.",
            "La burbuja vuela hasta que toca otra burbuja o el techo, y entonces se pega en el hueco más cercano.",
          ],
        },
        {
          type: "p",
          text: "El tablero está colocado como un panal: filas de 9 burbujas se alternan con filas de 8 desplazadas media burbuja a la derecha, así que cada burbuja puede tocar hasta otras seis.",
        },
      ],
    },
    {
      heading: "Juntar tres: cómo explotan las burbujas",
      blocks: [
        {
          type: "p",
          text: "Cuando tu burbuja cae tocando otras del **mismo color**, cuenta todo el grupo conectado, incluida la nueva. Con tres o más, el grupo explota. Dos no bastan: la burbuja se queda ahí, lo que aún puede servir como comienzo de un futuro trío.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "Un tablero de burbujas de colores. El lanzador tiene una burbuja azul con una gota, apuntada a un hueco junto a dos burbujas azules. La nueva burbuja y las dos azules que toca están rodeadas en verde lima.",
          caption:
            "La burbuja azul cae junto a dos azules. Eso forma un grupo de tres, así que explotan las tres.",
        },
        {
          type: "p",
          text: "En GameLake las burbujas brillan suavemente sobre el tablero nocturno y cada color tiene su propio símbolo: un corazón rosa, una estrella color miel, una hoja lima, una gota celeste, una luna lila y una flor melocotón, así que también puedes juntar por forma, no solo por color.",
        },
      ],
    },
    {
      heading: "Burbujas que caen y los cestos de puntos",
      blocks: [
        {
          type: "p",
          text: "Después de una explosión, todas las burbujas que ya no están unidas al techo, a través de una cadena de otras burbujas, caen del tablero. Su color da igual. Las burbujas que caen valen más que las que explotan, y son la forma de limpiar rápido los niveles grandes.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "Un tablero donde un racimo de siete burbujas cuelga de dos burbujas azules de arriba. El disparo completa un grupo azul de tres, rodeado en verde lima, y las siete burbujas que cuelgan debajo están rodeadas con líneas naranjas discontinuas.",
          caption:
            "Al explotar las tres azules (lima), las siete burbujas de debajo se sueltan (naranja discontinuo). Cada una puntúa y cae en un cesto que da puntos extra.",
        },
        {
          type: "p",
          text: "Las burbujas que caen van a parar a **cinco cestos de puntos** a lo largo de la parte de abajo, que valen **100, 250, 500, 250 y 100** puntos de izquierda a derecha. Una burbuja cae más o menos debajo de donde colgaba, con algún rebote, así que los racimos que tiras por el centro suelen puntuar más.",
        },
      ],
    },
    {
      heading: "Disparos, el techo y la línea",
      blocks: [
        {
          type: "p",
          text: "Cada nivel tiene un número fijo de **disparos**, que se ve arriba a la derecha. Todos cuentan, también los que explotan algo, así que juega para el objetivo en vez de disparar a lo más fácil.",
        },
        {
          type: "p",
          text: "En niveles más avanzados **el techo baja**: cada pocos disparos todo el tablero baja una fila. En Fácil empieza en el nivel 20, en Medio en el nivel 8 y en Difícil desde el primer nivel. Si una burbuja acaba por debajo de la línea, pierdes el nivel. Por eso vigila tus burbujas **más bajas**, no la altura media del tablero: una sola tira colgando por el centro es la que llega primero a la línea.",
        },
      ],
    },
    {
      heading: "Cambiar y la siguiente burbuja",
      blocks: [
        {
          type: "p",
          text: "Siempre ves la **siguiente** burbuja junto al lanzador. Toca el lanzador (o pulsa S en el teclado) para cambiarlas. Cambiar es gratis y puedes hacerlo tantas veces como quieras antes de disparar.",
        },
        {
          type: "p",
          text: "El lanzador solo carga colores que **siguen en el tablero**. Cuando eliminas la última burbuja de un color, ese color deja de salir, así que el final de un nivel se vuelve más fácil a medida que desaparecen colores.",
        },
      ],
    },
    {
      heading: "Burbujas especiales",
      blocks: [
        {
          type: "p",
          text: "Las burbujas especiales van llegando poco a poco según avanzas por los niveles, en el mismo orden en todas las dificultades:",
        },
        {
          type: "table",
          head: ["Burbuja", "Qué hace", "Aparece en"],
          rows: [
            ["Bomba", "Hace estallar dos anillos de burbujas a su alrededor cuando tu disparo la toca o explota una burbuja a su lado", "Nivel 2"],
            ["Arcoíris", "Se une a cualquier grupo de color, así que completa un trío de cualquier color", "Nivel 4"],
            ["Estrella", "Explota todas las burbujas del color con el que la golpeas, en todo el tablero", "Nivel 6"],
            ["Hielo", "Congelada: no encaja con nada hasta que explota una burbuja a su lado y la descongela", "Nivel 8"],
            ["Encadenada", "Sigue colgada aunque la dejes suelta, hasta que explota una burbuja a su lado", "Nivel 14"],
          ],
          caption: "Los niveles de jefe y el diario suelen tener más.",
        },
      ],
    },
    {
      heading: "Potenciadores",
      blocks: [
        {
          type: "p",
          text: "Los potenciadores son disparos especiales que cargas en lugar de una burbuja. Están en una bandeja debajo del tablero: toca uno para cargarlo, o pulsa del 1 al 4 en el ordenador. Empiezas con unos cuantos y solo consigues más jugando. No hay nada que comprar.",
        },
        {
          type: "table",
          head: ["Potenciador", "Qué hace"],
          rows: [
            ["Bola de fuego", "Atraviesa todas las burbujas de su camino, rebotando en las paredes"],
            ["Bomba", "Hace estallar las burbujas donde cae"],
            ["Arcoíris", "Explota todos los grupos de color que toca"],
            ["Mira larga", "Muestra la línea de mira completa y dónde caerá la burbuja durante 4 disparos"],
          ],
        },
        {
          type: "p",
          text: "Ganas potenciadores al terminar un nivel con **3 estrellas** por primera vez, al terminar **cada 5.º nivel** y al ganar el **diario**.",
        },
      ],
    },
    {
      heading: "Niveles sin fin, dificultad y el diario",
      blocks: [
        {
          type: "p",
          text: "No hay último nivel. Fácil, Medio y Difícil son cada uno su propio camino de niveles 1, 2, 3 y así sucesivamente, y tu progreso y tus estrellas se guardan por separado en cada uno. Cada nivel se crea a partir de una forma (filas, corazón, rombo, arco, columnas, zigzag, embudo, anillos o alas) y es igual para todos los jugadores, así que puedes comparar puntuaciones con tus amigos. La dificultad sube poco a poco: más colores, más filas, más burbujas especiales y, más adelante, un techo que baja. **Cada 10.º nivel es un nivel de jefe** con un color más, una fila más, un techo más rápido y tortuguitas que liberar.",
        },
        {
          type: "table",
          head: ["Modo", "Colores", "Techo", "Línea de mira"],
          rows: [
            ["Fácil", "3, hasta 5", "Quieto hasta el nivel 20", "Completa, hasta donde se pega"],
            ["Medio", "4, hasta 6", "Baja desde el nivel 8", "Más corta"],
            ["Difícil", "5, hasta 6", "Baja desde el nivel 1", "Corta"],
            ["Diario", "Un nivel Medio de mitad de camino", "Como en Medio", "Más corta"],
          ],
          caption:
            "El diario es un nivel especial al día, igual para todos los jugadores, con su propia clasificación.",
        },
      ],
    },
    {
      heading: "Puntos, combos y estrellas",
      blocks: [
        {
          type: "table",
          head: ["Qué pasa", "Puntos"],
          rows: [
            ["Cada burbuja que explota", "50"],
            ["Cada burbuja que cae", "80, más su cesto (de 100 a 500)"],
            ["Cada tortuga que liberas", "500"],
            ["Cada disparo que te sobra al ganar", "150"],
            ["Limpiar todo el tablero", "1000 de bonus"],
          ],
          caption:
            "Descongelar hielo, romper cadenas y quemar burbujas con la Bola de fuego también suma un poco.",
        },
        {
          type: "p",
          text: "Los disparos seguidos que explotan algo forman un **combo**: el segundo puntúa ×1,25, el tercero ×1,5, y así hasta el doble de puntos. Un disparo que no explota nada corta el combo.",
        },
        {
          type: "p",
          text: "Cada nivel da **de una a tres estrellas**. Ganar da la primera; la barra de estrellas de arriba muestra la puntuación que necesitas para la segunda y la tercera. Las caídas grandes, el cesto del medio, los combos largos y guardar disparos para el final son lo que te da tres.",
        },
      ],
    },
    {
      heading: "Cinco consejos para empezar",
      blocks: [
        {
          type: "ol",
          items: [
            "**Lee primero el objetivo.** En un nivel de tortugas solo importan de verdad las burbujas que las sostienen.",
            "**Apunta a lo que sostiene.** Explotar tres burbujas cerca de arriba puede tirar un racimo entero, y da muchos más puntos que explotar tres abajo.",
            "**Usa las paredes.** Un tiro de rebote lleva tu burbuja detrás de los obstáculos y bajo los salientes.",
            "**Mira la siguiente burbuja antes de disparar.** Si la actual no tiene un buen sitio, cámbiala.",
            "**¿Atascado? Toca Enséñame.** Hops, la tortuga que está junto al lanzador, te muestra el mejor tiro y te explica por qué.",
          ],
        },
        {
          type: "p",
          text: "Para saber más sobre rebotes, burbujas especiales, potenciadores y cómo conseguir tres estrellas, lee nuestros [trucos de Bubble Shooter](/es/guias/trucos-bubble-shooter/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega a Bubble Shooter?",
      "Apunta con el lanzador y dispara burbujas al tablero. Cuando una burbuja se junta con tres o más del mismo color, explotan, y las que se quedan colgando caen en los cestos de puntos. Cumple el objetivo del nivel antes de quedarte sin disparos y antes de que una burbuja cruce la línea de abajo.",
    ],
    [
      "¿Cuántas burbujas hay que juntar?",
      "Tres o más del mismo color, contando la que acabas de disparar. Dos del mismo color se quedan en el tablero. Una burbuja arcoíris cuenta como cualquier color.",
    ],
    [
      "¿Cuántos niveles hay?",
      "No se acaban nunca. Fácil, Medio y Difícil tienen cada uno su propia serie infinita de niveles, creados a partir de formas e iguales para todos, con un nivel de jefe cada 10 niveles.",
    ],
    [
      "¿Cómo libero a las tortugas?",
      "Haz caer sus burbujas. Las burbujas de tortuga no encajan con ningún color, así que explota o corta las burbujas que unen cada tortuga al techo y caerá libre.",
    ],
    [
      "¿Cómo consigo potenciadores?",
      "Jugando: termina un nivel con 3 estrellas por primera vez, termina cada 5.º nivel o gana el diario. Los potenciadores no se pueden comprar.",
    ],
    [
      "¿Cómo se consiguen tres estrellas en Bubble Shooter?",
      "Supera la tercera marca de la barra de estrellas. Tira racimos grandes sobre el cesto del medio, mantén los combos y gana con disparos de sobra, porque cada disparo que te queda da 150 puntos.",
    ],
    [
      "¿Bubble Shooter es gratis en GameLake?",
      "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin descargas, sin cuenta y sin nada que comprar.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
