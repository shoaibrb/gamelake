import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "checkers-rules-jumps-kings",
  slug: "reglas-de-las-damas",
  game: "checkers",
  title: "Reglas de las damas explicadas: saltos, coronación y mover hacia atrás",
  seoTitle: "Reglas de las damas: saltos dobles y coronación | GameLake",
  description:
    "¿Se puede comer doble en las damas? ¿Es obligatorio comer? ¿Se puede ir hacia atrás? Reglas oficiales, reglas de casa y otras variantes, explicadas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En las damas americanas estándar: **sí, se puede hacer un salto doble**, y triple, siempre que la misma ficha siga encontrando fichas que saltar. **Sí, es obligatorio comer** cuando hay una captura posible, aunque puedes elegir cuál. **No, una ficha normal no puede moverse ni comer hacia atrás**; solo la dama puede. Una ficha que llega a la última fila corona y su turno termina ahí.",
  sections: [
    {
      heading: "¿Se puede hacer un salto doble en las damas?",
      blocks: [
        {
          type: "p",
          text: "Sí. Después de un salto, si la misma ficha puede saltar otra ficha rival desde la casilla en la que ha caído, **tiene que seguir** en el mismo turno. No hay límite: un salto doble, triple o más largo cuenta como un solo movimiento, y la ficha puede cambiar de diagonal entre salto y salto. Todas las fichas saltadas salen del tablero.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w...w..",
              "....w...",
              "........",
              "....w...",
              "........",
              "..w.....",
              ".g...g..",
              "g...g...",
            ],
            paths: [["6,1", "4,3", "2,5", "0,3"]],
            captures: ["5,2", "3,4", "1,4"],
          },
          alt: "Un peón turquesa abajo a la izquierda salta tres fichas marfil seguidas: dos veces hacia arriba a la derecha y luego hacia arriba a la izquierda hasta la fila de arriba, donde corona.",
          caption:
            "Un salto triple. Las turquesas saltan tres fichas marfil en un solo movimiento, cambian de dirección en el último salto y llegan a la última fila para coronar.",
        },
        {
          type: "h3",
          text: "¿Se puede hacer un salto triple en las damas?",
        },
        {
          type: "p",
          text: "Sí, y las reglas lo tratan exactamente igual que un salto doble: una ficha, un turno y tantos saltos como haya disponibles. Un **peón** solo puede saltar hacia delante durante la serie, mientras que una **dama** puede saltar hacia delante y hacia atrás. Una ficha no puede saltar dos veces la misma ficha rival en un movimiento.",
        },
      ],
    },
    {
      heading: "¿Es obligatorio comer en las damas?",
      blocks: [
        {
          type: "p",
          text: "Sí. En las damas estándar **comer es obligatorio**: si alguna de tus fichas puede saltar, tienes que hacer una captura en lugar de un movimiento normal. Esta regla de captura obligatoria es lo que hace que las damas sean tan tácticas, porque tu rival puede ofrecerte una ficha sabiendo que tendrás que comerla.",
        },
        {
          type: "ul",
          items: [
            "**Tú eliges qué captura.** Si dos fichas distintas pueden saltar, o una ficha puede saltar en dos direcciones, elige la que quieras.",
            "**No tienes que comer el máximo de fichas.** Las damas americanas te dejan elegir un salto sencillo aunque haya un salto doble en otra parte.",
            "**Sí tienes que terminar la serie** que has empezado. No puedes parar a mitad de un salto múltiple.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".....w.w",
              "w.w.....",
              "........",
              "........",
              ".w...w..",
              "..g...g.",
              "...g....",
              "........",
            ],
            must: ["5,2", "5,6"],
            paths: [
              ["5,2", "3,0"],
              ["5,6", "3,4"],
            ],
            crosses: ["5,4"],
          },
          alt: "Dos peones turquesa tienen cada uno una ficha marfil delante en diagonal con una casilla vacía detrás, así que los dos pueden saltar. Un tercer peón turquesa, detrás de ellos, tiene un movimiento normal marcado con una cruz porque no está permitido.",
          caption:
            "Las turquesas pueden comer con cualquiera de las dos fichas marcadas y eligen cuál. Un movimiento normal, como el tachado, no está permitido mientras haya un salto posible.",
        },
        {
          type: "h3",
          text: "¿Qué es soplar una ficha?",
        },
        {
          type: "p",
          text: "En las partidas antiguas e informales, si no hacías un salto obligatorio, tu rival podía \"soplarte\" la ficha: quitar del tablero la ficha que debería haber comido. Soplar ya no forma parte de las reglas oficiales. Hoy, si alguien se salta una captura, simplemente se deshace el movimiento y se hace el salto. En GameLake el juego no te deja hacer un movimiento normal cuando hay una captura posible, así que no se te puede pasar sin querer.",
        },
      ],
    },
    {
      heading: "¿Se puede mover hacia atrás en las damas?",
      blocks: [
        {
          type: "p",
          text: "**Con una ficha normal, no.** En las damas americanas, un peón se mueve y come **solo en diagonal hacia delante**, hacia el lado de tu rival. No puede retroceder ni saltar una ficha rival que tenga detrás, aunque la casilla siguiente esté vacía.",
        },
        {
          type: "p",
          text: "**La dama, sí.** Cuando un peón corona, se mueve y come en diagonal en las cuatro direcciones, de una casilla en una. Por eso conseguir la primera dama suele ser un momento clave de la partida.",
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
                  "........",
                  "....g...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                highlight: ["3,4"],
                dots: ["2,3", "2,5"],
                crosses: ["5,2"],
              },
              alt: "Un peón turquesa con una ficha marfil detrás en diagonal. El peón puede ir a las dos casillas de delante, pero la casilla del salto hacia atrás está tachada.",
              caption:
                "Un peón no puede comer hacia atrás: solo se permiten los dos movimientos hacia delante.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "....G...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,4", "5,2"]],
                captures: ["4,3"],
              },
              alt: "La misma posición con una dama turquesa en lugar de un peón. La dama salta hacia atrás por encima de la ficha marfil y la come.",
              caption:
                "La dama sí puede: misma posición, pero ahora el salto hacia atrás es una captura (y es obligatoria).",
            },
          ],
        },
      ],
    },
    {
      heading: "La dama y la coronación: los detalles",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cuándo:** un peón corona en cuanto cae en la última fila, ya sea con un movimiento normal o con un salto.",
            "**Coronar termina el turno.** Si un peón llega a la última fila a mitad de un salto múltiple, se para ahí, aunque como dama pudiera seguir saltando. Podrá saltar en tu siguiente turno.",
            "**Cuánto se mueve la dama:** una casilla en diagonal por paso, hacia delante o hacia atrás. En las damas americanas la dama no vuela por el tablero.",
            "**Cuántas damas:** no hay límite. En un juego de verdad, se corona una ficha poniéndole encima una ficha capturada del mismo color.",
          ],
        },
      ],
    },
    {
      heading: "Reglas de casa habituales",
      blocks: [
        {
          type: "p",
          text: "Mucha gente aprende a jugar a las damas en casa con reglas que han ido cambiando con los años. Ninguna está mal para una partida entre amigos, pero no son las reglas estándar y cambian mucho la estrategia.",
        },
        {
          type: "table",
          head: ["Regla", "Damas americanas estándar", "Regla de casa habitual"],
          rows: [
            [
              "Comer",
              "Obligatorio",
              "Opcional, o \"soplar\" la ficha que no comió",
            ],
            ["Peones que comen hacia atrás", "No permitido", "A veces permitido"],
            [
              "Movimiento de la dama",
              "Una casilla cada vez",
              "Cualquier distancia por una diagonal",
            ],
            [
              "Llegar a la última fila a mitad de un salto",
              "El turno termina",
              "La nueva dama sigue saltando",
            ],
            ["Quién empieza", "Las fichas más oscuras", "Quien se acuerde"],
          ],
          caption:
            "Las reglas estándar comparadas con las que muchas familias juegan en casa.",
        },
        {
          type: "p",
          text: "GameLake sigue las reglas americanas estándar, así que los mismos hábitos te servirán contra Hops y en cualquier partida de club o torneo.",
        },
      ],
    },
    {
      heading: "Damas internacionales y otras variantes",
      blocks: [
        {
          type: "p",
          text: "Las damas americanas son una más de una gran familia de juegos de damas, y algunas de las reglas de arriba son justo donde se diferencian las variantes. Si has jugado en otro sitio y las reglas te parecieron distintas, probablemente sea por esto.",
        },
        {
          type: "table",
          head: [
            "Variante",
            "Tablero y fichas",
            "¿Los peones comen hacia atrás?",
            "Damas",
          ],
          rows: [
            [
              "Damas americanas / damas inglesas",
              "8×8, 12 cada uno",
              "No",
              "Una casilla cada vez",
            ],
            [
              "Damas internacionales",
              "10×10, 20 cada uno",
              "Sí",
              "Cualquier distancia (\"dama voladora\")",
            ],
            ["Damas rusas", "8×8, 12 cada uno", "Sí", "Cualquier distancia"],
            ["Damas brasileñas", "8×8, 12 cada uno", "Sí", "Cualquier distancia"],
          ],
          caption:
            "En qué se diferencian las principales variantes en las reglas por las que más se pregunta.",
        },
        {
          type: "p",
          text: "Las damas internacionales también tienen la **ley de la mayoría**: cuando puedes elegir entre varias capturas, tienes que hacer la serie que come más fichas, y empiezan las blancas. En las damas rusas, un peón que llega a la última fila a mitad de una captura corona en el acto y sigue saltando como dama.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Se puede hacer un salto doble en las damas?",
      "Sí. Si una ficha puede volver a saltar después de comer, tiene que seguir saltando en el mismo turno. Se permiten saltos dobles, triples y más largos.",
    ],
    [
      "¿Se puede ir hacia atrás en las damas?",
      "Solo con una dama. Las fichas normales solo se mueven y comen en diagonal hacia delante. Una vez coronada, la dama también puede moverse y comer hacia atrás.",
    ],
    [
      "¿Es obligatorio comer en las damas?",
      "Sí, según las reglas estándar. Si puedes comer, tienes que hacerlo, pero puedes elegir qué captura hacer cuando hay más de una.",
    ],
    [
      "¿Se puede hacer un salto triple en las damas?",
      "Sí. Una ficha sigue saltando mientras haya fichas rivales con casillas vacías detrás, así que los saltos triples y más largos son legales.",
    ],
    [
      "¿La dama puede comer hacia atrás?",
      "Sí. La dama puede saltar en las cuatro direcciones diagonales y puede combinar saltos hacia delante y hacia atrás en un mismo salto múltiple.",
    ],
    [
      "¿Coronar termina el turno en las damas?",
      "Sí. En las damas americanas, un peón que llega a la última fila corona y se para, aunque esté en mitad de una serie de saltos.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-checkers",
    "castling-en-passant-stalemate",
  ],
};

export default article;
