import type { TranslatedArticle } from "../types";

const EMPTY = Array.from({ length: 10 }, () => "..........");

/** Every square where row + column is even: the checkerboard every boat must touch. */
const CHECKER = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 2 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Every third diagonal: enough once the smallest boat left is 3 long. */
const EVERY_THIRD = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 3 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Rows with some squares replaced: [row, col, char]. */
function mark(marks: [number, number, string][]) {
  const rows = EMPTY.map((r) => r.split(""));
  for (const [r, c, ch] of marks) rows[r][c] = ch;
  return rows.map((r) => r.join(""));
}

const article: TranslatedArticle = {
  source: "sea-battle-strategy",
  slug: "estrategia-hundir-la-flota",
  game: "battleship",
  title: "Estrategia para Hundir la flota: dónde disparar y dónde esconder tus barcos",
  seoTitle: "Trucos para ganar a Hundir la flota | GameLake",
  description:
    "Gana más a Hundir la flota: busca en tablero de ajedrez, apunta al centro, remata rápido y usa que los barcos no se tocan. Y dónde esconder tu flota.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganar a Hundir la flota, **busca en forma de tablero de ajedrez**: todos los barcos miden al menos dos casillas, así que disparar a una casilla sí y otra no basta para encontrarlos todos. Empieza cerca del **centro**, donde se solapan más posiciones de barcos. Después de un tocado, dispara a las cuatro casillas de alrededor y luego **sigue la línea**. En GameLake los barcos nunca se tocan, así que sáltate las casillas que rodean a un barco hundido.",
  sections: [
    {
      heading: "Las reglas que marcan la estrategia",
      blocks: [
        {
          type: "p",
          text: "Hundir la flota es el clásico juego naval de adivinar, el que mucha gente conoce por el juego de mesa Battleship o como batalla naval. En GameLake, tú escondes cinco barcos y Hops otros cinco, cada uno en una carta náutica de 10×10, con filas de la A a la J y columnas del 1 al 10:",
        },
        {
          type: "table",
          head: ["Barco", "Largo"],
          rows: [
            ["Ferri", "5"],
            ["Remolcador", "4"],
            ["Velero", "3"],
            ["Bote de remos", "3"],
            ["Canoa", "2"],
          ],
          caption: "17 casillas con barco de 100.",
        },
        {
          type: "p",
          text: "Para la estrategia importan sobre todo dos reglas. **Los barcos nunca se tocan**, ni siquiera esquina con esquina, así que siempre hay un anillo de agua alrededor de cada uno. Y **un tocado o un hundido te dan otro disparo**, así que rematar rápido un barco te mantiene el turno.",
        },
      ],
    },
    {
      heading: "La búsqueda: dispara en tablero de ajedrez",
      blocks: [
        {
          type: "p",
          text: "Imagina la carta náutica como un tablero de ajedrez. Un barco de dos o más casillas, en horizontal o en vertical, siempre ocupa al menos una casilla oscura **y** una clara. Así que si solo disparas a las casillas oscuras, tienes garantizado tocar cada barco al menos una vez, con un máximo de **50 disparos en lugar de 100**.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: CHECKER },
          alt: "Una cuadrícula de 10 por 10 con una casilla sí y otra no en turquesa, como un tablero de ajedrez, 50 casillas en total.",
          caption:
            "Las 50 casillas turquesas: todos los barcos de la carta tienen que tocar al menos una.",
        },
        {
          type: "p",
          text: "Cuando hayas hundido la canoa, el barco más pequeño que queda mide tres casillas y puedes separar aún más los disparos: basta con una de cada **tres** diagonales, que son solo 34 casillas.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: EVERY_THIRD },
          alt: "Una cuadrícula de 10 por 10 con líneas diagonales de casillas turquesas, una de cada tres diagonales, 34 casillas en total.",
          caption:
            "Si solo quedan barcos de 3 o más, estas 34 casillas bastan para encontrarlos todos.",
        },
      ],
    },
    {
      heading: "Apunta primero al centro",
      blocks: [
        {
          type: "p",
          text: "No todas las casillas tienen la misma probabilidad de esconder un barco. Si cuentas de cuántas formas puede pasar cada barco por una casilla, el centro gana de calle: una casilla de esquina solo se puede cubrir de 10 formas con los cinco barcos, y una casilla central de 34. Los bordes son menos probables simplemente porque los barcos cerca de ellos tienen menos formas de caber.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            heat: true,
            numbers: true,
          },
          alt: "Un mapa de calor de la carta náutica vacía de 10 por 10. Cada casilla muestra de cuántas formas pueden cubrirla los cinco barcos: 10 en las esquinas, subiendo hasta 34 en las cuatro casillas centrales.",
          caption:
            "En una carta vacía: de cuántas formas pueden pasar los cinco barcos por cada casilla. Cuanto más naranja, más probable.",
        },
        {
          type: "p",
          text: "Así que empieza tu tablero de ajedrez por el centro y ve hacia fuera. A medida que se acumulen los agua, vuelve a contar mentalmente: una casilla encerrada entre agua ya no puede tener el ferri, así que las zonas de agua abierta pasan a ser los mejores objetivos. Este recuento es exactamente como juega Hops en **Difícil**.",
        },
      ],
    },
    {
      heading: "El remate: después de un tocado",
      blocks: [
        {
          type: "p",
          text: "Un tocado te dice que hay un barco, pero no hacia dónde está. Dispara a las **cuatro vecinas** (arriba, abajo, izquierda y derecha), nunca a las diagonales: los barcos no se doblan. Cuando un segundo tocado te muestre la dirección, sigue por esa línea hasta que salga agua, y luego vuelve y prueba el otro extremo.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [3, 4, "*"],
                  [5, 4, "*"],
                  [4, 3, "*"],
                  [4, 5, "*"],
                ]),
              },
              alt: "Un tocado en E5, con aros verdes de objetivo en las cuatro casillas de al lado: D5, F5, E4 y E6.",
              caption: "Un tocado en E5: prueba las cuatro casillas de alrededor.",
            },
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [4, 5, "x"],
                  [3, 4, "o"],
                  [4, 3, "*"],
                  [4, 6, "*"],
                ]),
              },
              alt: "Tocados en E5 y E6 y un agua en D5. Unos aros verdes de objetivo marcan E4 y E7, los dos extremos de la línea.",
              caption:
                "Un segundo tocado en E6: el barco está en horizontal, así que dispara a los extremos, E4 y E7.",
            },
          ],
        },
        {
          type: "tip",
          text: "Como un tocado te da otro disparo, un buen remate puede hundir un barco entero en un solo turno.",
        },
      ],
    },
    {
      heading: "Aprovecha la regla de que no se tocan",
      blocks: [
        {
          type: "p",
          text: "Cuando un barco se hunde, todas las casillas que lo tocan, esquinas incluidas, tienen que ser agua. Táchalas y no gastes ni un disparo en ellas. Alrededor de un ferri hundido en agua abierta son hasta 16 casillas a las que nunca tendrás que disparar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: mark([
              [2, 3, "x"],
              [2, 4, "x"],
              [2, 5, "x"],
              [1, 2, "-"],
              [1, 3, "-"],
              [1, 4, "-"],
              [1, 5, "-"],
              [1, 6, "-"],
              [2, 2, "-"],
              [2, 6, "-"],
              [3, 2, "-"],
              [3, 3, "-"],
              [3, 4, "-"],
              [3, 5, "-"],
              [3, 6, "-"],
            ]),
            boats: [{ r: 2, c: 3, len: 3 }],
          },
          alt: "Un barco hundido de tres casillas en C4 a C6, con un tocado en cada casilla. Las doce casillas de su alrededor, de B3 a D7, están tachadas como agua.",
          caption:
            "Un velero hundido en C4–C6: en las 12 casillas tachadas de alrededor no puede haber ningún barco.",
        },
        {
          type: "p",
          text: "La misma regla ayuda mientras buscas. Una casilla encajada entre el anillo de un barco hundido y el borde puede ser demasiado pequeña para cualquiera de los barcos que siguen a flote, así que también puedes saltártela.",
        },
      ],
    },
    {
      heading: "Dónde esconder tus barcos",
      blocks: [
        {
          type: "p",
          text: "En GameLake no tienes que arrastrar los barcos: pulsas **Mezclar barcos** hasta que te guste la colocación, y todas las colocaciones cumplen la regla de que no se tocan. Así que la pregunta es con qué mezcla quedarte.",
        },
        {
          type: "ul",
          items: [
            "**Contra Hops en Difícil, prioriza los bordes.** Difícil apunta donde es más probable que quepan los barcos, que es el centro. En 3000 partidas de prueba que jugamos con el código del propio juego, las flotas con al menos la mitad de sus casillas en el borde aguantaron unos cuatro disparos más contra Difícil que las flotas con menos de una quinta parte ahí.",
            "**En Fácil y Medio, casi da igual.** Fácil dispara al azar y Medio busca en tablero de ajedrez, así que ninguna colocación es mucho más segura que otra. En nuestras partidas de prueba la diferencia fue de un disparo más o menos.",
            "**Contra personas, evita los patrones.** Los cinco barcos en fila, o la misma colocación en cada partida, se acaban descubriendo. Mezcla bordes y agua abierta, horizontales y verticales.",
            "**Esconde bien la canoa.** Con dos casillas es el barco más difícil de encontrar: contra Difícil fue el último en quedar a flote en más de la mitad de nuestras partidas de prueba, y un barco a flote es una partida que todavía no está perdida.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            boats: [
              { r: 9, c: 2, len: 5 },
              { r: 1, c: 9, len: 4, vertical: true },
              { r: 0, c: 1, len: 3 },
              { r: 4, c: 0, len: 3, vertical: true },
              { r: 5, c: 5, len: 2, vertical: true },
            ],
          },
          alt: "Una flota colocada sobre todo a lo largo de los bordes: el ferri en J3 a J7, el remolcador bajando de B10 a E10, un barco de tres en A2 a A4, otro bajando de E1 a G1 y la canoa en agua abierta en F6 y G6.",
          caption:
            "Una colocación que iría bien contra Difícil: cuatro barcos en los bordes, sin tocarse, y la canoa en agua abierta para que el patrón no sea demasiado evidente.",
        },
      ],
    },
    {
      heading: "Cómo juega Hops",
      blocks: [
        {
          type: "table",
          head: ["Nivel", "Cómo busca Hops", "Después de un tocado"],
          rows: [
            ["Fácil", "Casillas al azar", "Remata el barco"],
            [
              "Medio",
              "Casillas al azar del tablero de ajedrez, saltándose el agua que rodea a los barcos hundidos",
              "Remata el barco",
            ],
            [
              "Difícil",
              "La casilla donde caben más posiciones de barcos, recontada después de cada disparo",
              "Remata el barco",
            ],
          ],
        },
        {
          type: "p",
          text: "Para ganar a Difícil tienes que buscar al menos tan bien como él, lo que significa juntar el tablero de ajedrez, el centro primero y la regla de que no se tocan. Si te gustan los juegos de lógica y probabilidad, [cómo ganar al Buscaminas](/es/guias/como-ganar-buscaminas/) usa el mismo tipo de razonamiento, y [cómo ganar a las damas](/es/guias/como-ganar-damas/) y [cómo ganar al 4 en raya](/es/guias/como-ganar-4-en-raya/) son buenos siguientes retos contra Hops.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia en Hundir la flota?",
      "Busca en tablero de ajedrez empezando por el centro, dispara a las cuatro vecinas después de un tocado y sigue la línea, y sáltate todas las casillas que tocan a un barco hundido.",
    ],
    [
      "¿Dónde es mejor colocar los barcos?",
      "No hay ninguna casilla siempre segura, pero contra un rival que juega con probabilidades, como Hops en Difícil, los barcos en los bordes aguantan un poco más porque el centro se busca primero. Contra personas, evita los patrones previsibles.",
    ],
    [
      "¿Cuál es el mejor primer disparo?",
      "Una de las cuatro casillas centrales (E5, E6, F5 o F6). Pueden cubrirlas más posiciones de barcos que a cualquier otra casilla.",
    ],
    [
      "¿Los barcos se pueden tocar en Hundir la flota?",
      "En GameLake no: los barcos nunca se tocan, ni siquiera por las esquinas. Algunas reglas de mesa permiten que se toquen, así que acuérdalo antes de jugar con amigos.",
    ],
    [
      "¿Se vuelve a disparar después de un tocado?",
      "En GameLake, sí: un tocado o un hundido te dejan disparar otra vez. Después de un agua, le toca al otro jugador.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-checkers",
  ],
};

export default article;
