import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-checkers",
  slug: "como-jugar-damas",
  game: "checkers",
  title: "Cómo jugar a las damas: reglas, colocación y coronación",
  seoTitle: "Cómo jugar a las damas: reglas y colocación | GameLake",
  description:
    "Aprende a jugar a las damas en 5 minutos: cómo colocar las 12 fichas, cómo se mueven y comen, cómo funciona la dama y cómo se gana. Con diagramas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Las damas se juegan en un tablero de 8×8 entre dos jugadores con **12 fichas cada uno**, colocadas en las casillas oscuras de las tres filas más cercanas a cada jugador. Las fichas avanzan **una casilla en diagonal hacia delante**, y se come **saltando por encima** de una ficha rival hasta la casilla vacía de detrás. Si puedes comer, es obligatorio. Llega al otro lado y tu ficha corona y se convierte en **dama**, que también puede ir hacia atrás. Ganas cuando tu rival se queda sin fichas o no puede mover.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [
        {
          type: "p",
          text: "Las damas usan el mismo tablero que el ajedrez: 64 casillas en 8 filas de 8, alternando oscuras y claras. Solo se usan las **32 casillas oscuras**. Cada jugador tiene 12 fichas planas y redondas de su color, así que hay **24 fichas** en total. Los juegos de toda la vida suelen ser de fichas blancas y negras (o rojas y negras); en GameLake tú juegas con las fichas turquesa y Hops, la tortuga, con las de color marfil, y las fichas se colocan en las casillas oscuras de color ciruela.",
        },
        {
          type: "p",
          text: "Una ficha normal se llama **peón** (o simplemente \"ficha\"). Un peón que llega al otro lado se convierte en **dama**.",
        },
      ],
    },
    {
      heading: "Cómo colocar el tablero de damas",
      blocks: [
        {
          type: "ol",
          items: [
            "**Pon el tablero en la posición correcta.** Cada jugador debe tener una **casilla oscura en la esquina inferior izquierda** (y una clara en la inferior derecha).",
            "**Coloca tus 12 fichas** en las casillas oscuras de las tres filas más cercanas a ti: 4 fichas por fila.",
            "**Tu rival hace lo mismo** en su lado.",
            "**Deja vacías las dos filas centrales.** Ahí es donde se juegan los primeros movimientos.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w.w.w.w",
              "w.w.w.w.",
              ".w.w.w.w",
              "........",
              "........",
              "g.g.g.g.",
              ".g.g.g.g",
              "g.g.g.g.",
            ],
            sides: true,
          },
          alt: "Un tablero de damas al principio de la partida. Doce fichas marfil ocupan las casillas oscuras de las tres filas de arriba y doce fichas turquesa las casillas oscuras de las tres filas de abajo. Las dos filas centrales están vacías y la casilla de la esquina inferior izquierda es oscura.",
          caption:
            "La posición inicial: 12 fichas cada uno en las casillas oscuras, dos filas vacías en el centro y una casilla oscura en la esquina inferior izquierda de cada jugador.",
        },
        {
          type: "tip",
          text: "Comprobación rápida: si la casilla de la esquina de tu derecha es oscura, el tablero está mal girado. Hay jugadores que lo recuerdan con la frase \"clara a la derecha\".",
        },
        {
          type: "h3",
          text: "¿Quién empieza?",
        },
        {
          type: "p",
          text: "Según las reglas oficiales americanas, **empiezan las fichas más oscuras**. En las partidas informales, muchas familias simplemente eligen color o lo echan a cara o cruz y luego se turnan. En GameLake siempre empiezan las turquesas, y contra un amigo puedes pedir la revancha todas las veces que quieras.",
        },
      ],
    },
    {
      heading: "Cómo se mueven las fichas",
      blocks: [
        {
          type: "p",
          text: "Los jugadores mueven una ficha por turno. Un peón avanza **una casilla en diagonal hacia delante**, a una casilla oscura vacía. No puede ir recto, ni de lado, ni (hasta que sea dama) hacia atrás, y no puede caer sobre otra ficha.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "...w....",
                  "........",
                  "........",
                  "..g.....",
                  "........",
                  "........",
                ],
                highlight: ["5,2"],
                dots: ["4,1", "4,3"],
              },
              alt: "Un peón turquesa con dos puntos verdes en las dos casillas oscuras que tiene delante en diagonal.",
              caption:
                "Un peón tiene como mucho dos movimientos: una casilla en diagonal hacia delante, a la izquierda o a la derecha.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...w....",
                  "..g.....",
                  "........",
                  "........",
                ],
                paths: [["5,2", "3,4"]],
                captures: ["4,3"],
              },
              alt: "Un peón turquesa salta en diagonal por encima de una ficha marfil que tiene justo delante y cae en la casilla vacía de detrás. La ficha marfil está rodeada en naranja.",
              caption:
                "Una captura: salta por encima de la ficha rival hasta la casilla vacía justo detrás. La ficha saltada sale del tablero.",
            },
          ],
        },
      ],
    },
    {
      heading: "Cómo se come (los saltos)",
      blocks: [
        {
          type: "p",
          text: "Si una ficha rival está en diagonal junto a la tuya y la casilla **justo detrás** está vacía, puedes saltar por encima y quitarla del tablero. Tres reglas hacen que las damas sean lo que son:",
        },
        {
          type: "ul",
          items: [
            "**Comer es obligatorio.** Si puedes comer, tienes que hacerlo, aunque sea una trampa. Si tienes varias capturas, puedes elegir cuál.",
            "**Sigue saltando mientras puedas.** Si la ficha que acaba de saltar puede volver a saltar desde su nueva casilla, tiene que seguir. Eso es un salto doble (o triple, o más).",
            "**Los peones solo comen hacia delante.** Solo las damas pueden comer hacia atrás.",
          ],
        },
        {
          type: "p",
          text: "Estas reglas son las que más sorprenden a los principiantes, así que explicamos cada una con diagramas en [reglas de las damas: saltos, coronación y comer hacia atrás](/es/guias/reglas-de-las-damas/).",
        },
      ],
    },
    {
      heading: "La dama",
      blocks: [
        {
          type: "p",
          text: "Cuando uno de tus peones llega a la fila del otro extremo del tablero, **corona**: en un juego de verdad, tu rival pone encima una de tus fichas capturadas, y en GameLake le sale una coronita dorada. Coronar termina ese movimiento, aunque la ficha haya llegado en mitad de una serie de saltos.",
        },
        {
          type: "p",
          text: "La dama se mueve y come **en diagonal hacia delante o hacia atrás**, pero siempre de una casilla en una (en las damas americanas, la dama no recorre el tablero como un alfil de ajedrez). Esa libertad hace que una dama valga mucho más que un peón.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "..g.....",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["1,2", "0,1"]],
              },
              alt: "Un peón turquesa a una fila del otro extremo avanza en diagonal hasta la fila de arriba.",
              caption: "Llega a la última fila y tu peón corona como dama.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...G....",
                  "........",
                  "........",
                  "........",
                ],
                dots: ["3,2", "3,4", "5,2", "5,4"],
              },
              alt: "Una dama turquesa en el centro del tablero con puntos verdes en las cuatro casillas diagonales que la rodean.",
              caption:
                "La dama se mueve una casilla en cualquiera de las cuatro direcciones diagonales.",
            },
          ],
        },
      ],
    },
    {
      heading: "Cómo se gana (y cuándo hay empate)",
      blocks: [
        {
          type: "p",
          text: "Ganas cuando tu rival **no puede hacer ningún movimiento** en su turno. Eso pasa porque le has comido todas las fichas o porque todas las que le quedan están bloqueadas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "......w.",
              ".....g.g",
              "....g...",
              "........",
              "........",
              ".g......",
              "........",
            ],
            highlight: ["1,6"],
          },
          alt: "Al marfil le queda un peón arriba a la derecha. Las dos casillas que tiene delante están ocupadas por fichas turquesa y la casilla a la que saltaría también, así que no puede moverse.",
          caption:
            "Le toca al marfil, pero su último peón está bloqueado: las dos casillas de delante están ocupadas y tampoco puede saltar. Ganan las turquesas.",
        },
        {
          type: "p",
          text: "Una partida también puede acabar en **empate** (tablas): si los dos jugadores lo acuerdan o si ninguno puede avanzar. Las reglas de torneo limitan cuánto puede durar una partida sin capturas. En GameLake, 40 jugadas cada uno sin capturas ni movimientos de peón, o la misma posición repetida tres veces, terminan la partida en empate.",
        },
      ],
    },
    {
      heading: "Damas para principiantes y niños: las reglas en seis líneas",
      blocks: [
        {
          type: "ol",
          items: [
            "12 fichas cada uno, en las casillas oscuras de tus tres primeras filas.",
            "Avanza una casilla en diagonal hacia delante a una casilla vacía.",
            "Salta por encima de una ficha rival para comerla, y sigue saltando si puedes.",
            "Si puedes comer, tienes que hacerlo.",
            "Llega al otro lado para conseguir una dama, que también puede ir hacia atrás.",
            "Cómete todas las fichas de tu rival, o déjalo sin movimientos, para ganar.",
          ],
        },
        {
          type: "p",
          text: "La forma más rápida de aprender es jugar unas cuantas partidas. En GameLake, el nivel **Fácil** de Hops comete errores a propósito, el juego te muestra todos los movimientos legales al tocar una ficha, las fichas que tienen que comer llevan un aro naranja discontinuo y **Enséñame** te marca una buena jugada y te explica por qué con palabras sencillas. Cuando quieras empezar a ganar, lee [cómo ganar a las damas](/es/guias/como-ganar-damas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas fichas tiene el juego de damas?",
      "24 en total: 12 por jugador. Empiezan en las casillas oscuras de las tres filas más cercanas a cada jugador.",
    ],
    [
      "¿Cómo se colocan las fichas de las damas?",
      "Gira el tablero para que cada jugador tenga una casilla oscura en la esquina inferior izquierda. Pon tus 12 fichas en las casillas oscuras de tus tres primeras filas y deja vacías las dos filas centrales.",
    ],
    [
      "¿Qué color empieza en las damas?",
      "Según las reglas oficiales, empiezan las fichas más oscuras (normalmente las negras). En las partidas informales se suele acordar o echar a cara o cruz. En GameLake empiezan las turquesas.",
    ],
    [
      "¿Las fichas de las damas pueden ir hacia atrás?",
      "Solo las damas. Una ficha normal (un peón) solo puede moverse y comer en diagonal hacia delante. Cuando corona, puede ir en las dos direcciones.",
    ],
    [
      "¿Qué pasa cuando una ficha llega al otro lado?",
      "Corona como dama y su movimiento termina ahí. La dama puede moverse y comer en diagonal hacia delante y hacia atrás.",
    ],
    [
      "¿Las damas inglesas son las mismas que las americanas?",
      "Sí. \"Checkers\" es el nombre americano y \"draughts\" el británico del mismo juego de 8×8, también llamado damas inglesas. Es el que jugamos en GameLake.",
    ],
  ],
  related: [
    "checkers-rules-jumps-kings",
    "how-to-win-checkers",
    "how-to-play-ludo",
    "how-to-play-dominoes",
  ],
};

export default article;
