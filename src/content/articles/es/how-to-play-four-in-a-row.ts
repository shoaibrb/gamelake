import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-four-in-a-row",
  slug: "como-jugar-4-en-raya",
  game: "connect4",
  title: "Cómo jugar al 4 en raya: reglas para principiantes",
  seoTitle: "Cómo jugar al 4 en raya: reglas y cómo se gana | GameLake",
  description:
    "Reglas del 4 en raya con palabras sencillas: el tablero de 7×6, soltar fichas, las cuatro formas de ganar, quién empieza, el empate y las dudas típicas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El 4 en raya se juega en un tablero vertical de **7 columnas y 6 filas**. Dos jugadores sueltan por turnos una ficha en cualquier columna que no esté llena, y la ficha cae hasta el **hueco libre más bajo**. Gana el primero que pone **cuatro fichas en línea**, en horizontal, en vertical o en diagonal. Si se llenan los 42 huecos sin ninguna línea de cuatro, la partida es empate.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [
        {
          type: "p",
          text: "Un tablero vertical de 7 columnas y 6 filas (42 huecos) y 21 fichas de cada uno de dos colores. Es justo lo necesario para llenar todos los huecos, así que nunca te quedas sin fichas. El juego se ha vendido con muchos nombres, el más conocido Conecta 4, la versión que sacó Milton Bradley en 1974. Las reglas de abajo son las estándar que comparten todos.",
        },
        {
          type: "p",
          text: "Para aprender no necesitas tablero: el [4 en raya de GameLake](/es/juegos/4-en-raya/) usa la misma cuadrícula de 7×6, con fichas verdes para ti y naranjas para Hops, la tortuga, o para un amigo.",
        },
      ],
    },
    {
      heading: "Las reglas, paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "Cada jugador elige un color. Decide con tu rival quién empieza (más abajo te contamos cómo).",
            "En tu turno, suelta **una ficha** por arriba de cualquier columna que todavía tenga sitio.",
            "La ficha cae en línea recta hasta el hueco libre más bajo de esa columna. No puedes ponerla más arriba ni en mitad del tablero.",
            "Se juega por turnos. No puedes saltarte un turno, mover una ficha ya jugada ni jugar dos a la vez.",
            "El primer jugador con **cuatro fichas suyas en línea recta** gana en el acto.",
            "Si el tablero se llena y nadie tiene cuatro en raya, la partida es **empate**.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              "...O...",
              "..GGO..",
            ],
            arrows: [3],
            highlight: ["3,3"],
          },
          alt: "Un tablero de 4 en raya con cinco fichas abajo. Una flecha apunta hacia la columna central, y un aro marca el hueco vacío justo encima de la ficha naranja de esa columna.",
          caption:
            "Las verdes sueltan una ficha en la columna central. Cae por los huecos vacíos y se para encima de la ficha naranja (marcado).",
        },
        {
          type: "p",
          text: "Esa regla de la gravedad es lo que hace el juego. Solo puedes jugar encima de lo que ya hay, así que cada ficha que sueltas abre además el hueco de encima, para ti o para tu rival.",
        },
      ],
    },
    {
      heading: "Las cuatro formas de ganar",
      blocks: [
        {
          type: "p",
          text: "Una línea de cuatro puede ir en cuatro direcciones: **en horizontal** por una fila, **en vertical** por una columna o por cualquiera de las dos **diagonales**. Todas cuentan igual. Cinco o más en línea también gana, porque contiene una línea de cuatro.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  ".......",
                  ".......",
                  ".OOO...",
                  ".GGGG..",
                ],
                highlight: ["5,1", "5,2", "5,3", "5,4"],
              },
              alt: "Cuatro fichas verdes una al lado de otra en la fila de abajo, marcadas, con tres fichas naranjas encima.",
              caption: "En horizontal, por una fila.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..GO...",
                  "..GO...",
                  "..GO...",
                ],
                highlight: ["2,2", "3,2", "4,2", "5,2"],
              },
              alt: "Cuatro fichas verdes apiladas en una columna, marcadas, junto a tres fichas naranjas en la columna de al lado.",
              caption: "En vertical, por una columna.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "....G..",
                  "...GO..",
                  "..GGO..",
                  ".GOOGO.",
                ],
                highlight: ["5,1", "4,2", "3,3", "2,4"],
              },
              alt: "Cuatro fichas verdes subiendo en diagonal de abajo a la izquierda hacia arriba a la derecha, marcadas, apoyadas sobre otras fichas.",
              caption: "En diagonal, subiendo hacia la derecha.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..OG...",
                  "..OGG..",
                  ".OGOOG.",
                ],
                highlight: ["2,2", "3,3", "4,4", "5,5"],
              },
              alt: "Cuatro fichas verdes bajando en diagonal de arriba a la izquierda hacia abajo a la derecha, marcadas, apoyadas sobre otras fichas.",
              caption: "En diagonal, bajando hacia la derecha.",
            },
          ],
        },
        {
          type: "p",
          text: "Contando todas las posiciones del tablero, hay **69 líneas de cuatro posibles**: 24 horizontales, 21 verticales y 24 diagonales. Las diagonales son las que más se les escapan a los principiantes, tanto al atacar como al defender, así que revísalas en cada turno.",
        },
      ],
    },
    {
      heading: "¿Quién empieza?",
      blocks: [
        {
          type: "p",
          text: "Las reglas no lo fijan, así que hay que acordarlo antes de empezar: echarlo a cara o cruz, dejar que empiece el más pequeño o que empiece quien perdió la última partida. Vale la pena ir alternando, porque salir primero es una ventaja real. Un análisis por ordenador de 1988 demostró que el primer jugador siempre puede ganar con un juego perfecto empezando por la columna central.",
        },
        {
          type: "p",
          text: "Pero nadie juega a la perfección, así que en la práctica el segundo jugador gana muchas partidas. En GameLake el primer movimiento cambia después de cada partida, así que practicas los dos lados.",
        },
      ],
    },
    {
      heading: "Cómo termina una partida",
      blocks: [
        {
          type: "ul",
          items: [
            "**Victoria.** La partida se para en cuanto alguien completa cuatro en raya, aunque esa jugada también bloquee al otro jugador. La victoria más rápida posible es con la 4.ª ficha del primer jugador, la 7.ª ficha de la partida.",
            "**Empate.** Los 42 huecos están llenos y ninguno de los dos tiene cuatro en raya. Los empates son raros entre principiantes, que suelen dejar alguna línea abierta, pero se dan más a medida que los dos jugadores aprenden a bloquear.",
          ],
        },
      ],
    },
    {
      heading: "Dudas típicas de principiante",
      blocks: [
        {
          type: "table",
          head: ["Pregunta", "Respuesta"],
          rows: [
            [
              "¿Puedo poner una ficha en cualquier sitio?",
              "No. Siempre cae al hueco libre más bajo de la columna que elijas.",
            ],
            [
              "¿Puedo jugar en una columna llena?",
              "No. Cuando una columna tiene 6 fichas, queda cerrada el resto de la partida.",
            ],
            ["¿Cuentan las diagonales?", "Sí, en las dos direcciones."],
            [
              "¿Cinco en raya gana?",
              "Sí. Cualquier línea que contenga cuatro fichas tuyas seguidas gana.",
            ],
            [
              "¿Tengo que bloquear a mi rival?",
              "Ninguna regla lo obliga, pero si tiene tres en raya con un cuarto hueco jugable, ganará en su próximo turno si no lo bloqueas.",
            ],
            ["¿Puedo pasar?", "No. Tienes que soltar una ficha en cada turno."],
          ],
        },
      ],
    },
    {
      heading: "Jugar en GameLake",
      blocks: [
        {
          type: "p",
          text: "Toca (o haz clic en) una columna para soltar tu ficha verde. Juega contra **Hops, la tortuga**, en Fácil, Medio o Difícil: en Fácil calcula un par de jugadas por adelantado, en Medio cuatro y en Difícil seis, lo que hace de Difícil un auténtico reto. Elige **2 jugadores** para jugar contra un amigo en el mismo móvil u ordenador, pasándolo entre turnos. Es gratis, funciona en el navegador y no hay que descargar nada.",
        },
      ],
    },
    {
      heading: "Tres consejos para tus primeras partidas",
      blocks: [
        {
          type: "ol",
          items: [
            "**Empieza por la columna central.** Los huecos del centro forman parte de más líneas posibles que los de los bordes, así que te dan más formas de hacer cuatro.",
            "**Busca amenazas antes de cada jugada.** Mira si tu rival tiene tres en línea con un cuarto hueco que no puedes ignorar, y bloquéalo.",
            "**No sueltes una ficha justo debajo de un hueco que necesita tu rival.** Le dejas jugar encima y ganar.",
          ],
        },
        {
          type: "p",
          text: "Cuando quieras más, nuestra [guía de estrategia para ganar al 4 en raya](/es/guias/como-ganar-4-en-raya/) explica las dobles amenazas y la idea de las filas pares e impares que usan los buenos jugadores.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega al 4 en raya?",
      "Los jugadores sueltan por turnos una ficha en una columna de un tablero vertical de 7×6. Cada ficha cae al hueco libre más bajo. Gana el primero que pone cuatro fichas suyas en línea, en horizontal, en vertical o en diagonal.",
    ],
    [
      "¿Cuántas fichas tiene cada jugador?",
      "21 cada uno. El tablero tiene 42 huecos, así que entre los dos jugadores lo llenan exactamente.",
    ],
    [
      "¿Las diagonales cuentan en el 4 en raya?",
      "Sí. Cuatro en raya en diagonal, en cualquiera de las dos direcciones, gana igual que en una fila o una columna.",
    ],
    [
      "¿Qué pasa si se llena el tablero?",
      "Si los 42 huecos están llenos y nadie tiene cuatro en raya, la partida es empate.",
    ],
    [
      "¿Quién debe empezar?",
      "Conviene acordarlo antes de empezar e ir alternando entre partidas. El primer jugador tiene ventaja: con un juego perfecto, empezar por la columna central siempre gana.",
    ],
    [
      "¿Se puede jugar al 4 en raya con un solo jugador?",
      "Sí. En GameLake puedes jugar contra Hops, la tortuga, en Fácil, Medio o Difícil, o elegir 2 jugadores para jugar con un amigo en un mismo dispositivo.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "tic-tac-toe-strategy",
    "how-to-play-reversi",
  ],
};

export default article;
