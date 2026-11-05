import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dominoes",
  slug: "como-jugar-domino",
  game: "dominoes",
  title: "Cómo jugar dominó: reglas para principiantes",
  seoTitle: "Cómo jugar dominó: reglas para principiantes | GameLake",
  description:
    "Aprende a jugar dominó: 7 fichas por jugador, cómo casar los extremos, los dobles, robar del pozo, contar los puntos y jugar a 100, con consejos.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para jugar dominó, se ponen boca abajo las 28 fichas de un juego doble seis, se revuelven y cada jugador toma **7 fichas** (con dos jugadores). Sale el doble más alto y, por turnos, cada uno coloca una ficha cuyo número **coincida con un extremo abierto** de la fila. Si no puedes jugar, robas del pozo (o pasas, en el dominó de bloqueo). El primero que se queda sin fichas se anota **los puntos que quedan en las manos de los demás**, y gana quien llega antes a **100 puntos**.",
  sections: [
    {
      heading: "Qué necesitas: el dominó doble seis",
      blocks: [
        {
          type: "p",
          text: "El juego clásico es el **doble seis**: 28 fichas rectangulares divididas en dos mitades, cada una con entre 0 y 6 puntos. Cada pareja de números aparece una sola vez, desde el 0-0 (la blanca doble) hasta el 6-6. Siete de las fichas son **dobles**, con el mismo número en las dos mitades. Si sumas todas las fichas, el juego tiene 168 puntos.",
        },
        {
          type: "p",
          text: "Algunas palabras que vas a oír mucho:",
        },
        {
          type: "ul",
          items: [
            "**Pozo**: el montón de fichas boca abajo que nadie ha tomado todavía (también se le llama sopa o montón).",
            "**Fila** o **línea de juego**: la cadena de fichas que hay sobre la mesa.",
            "**Extremos abiertos**: los dos números de las puntas de la fila. Son los únicos sitios donde se puede jugar.",
            "**¡Dominó!**: lo que se dice al colocar la última ficha.",
          ],
        },
      ],
    },
    {
      heading: "Preparación: cuántas fichas toma cada jugador",
      blocks: [
        {
          type: "p",
          text: "Pon las 28 fichas boca abajo y revuélvelas bien. Después, cada jugador toma sus fichas y las pone de canto para que solo él vea los puntos. Las que sobran forman el pozo.",
        },
        {
          type: "table",
          head: ["Jugadores", "Fichas por jugador", "Quedan en el pozo"],
          rows: [
            ["2", "7", "14"],
            ["3", "5 (lo habitual)", "13"],
            ["4", "5 (lo habitual)", "8"],
          ],
          caption:
            "Con dos jugadores lo normal son siete fichas cada uno. Con tres o cuatro, los reglamentos varían y algunos reparten 6 o 7, así que conviene acordarlo antes de empezar.",
        },
        {
          type: "p",
          text: "Cuatro jugadores también pueden jugar por parejas, con cada compañero sentado frente al otro. Todo lo que sigue funciona igual.",
        },
      ],
    },
    {
      heading: "Quién sale primero",
      blocks: [
        {
          type: "p",
          text: "Sale el jugador que tiene el **doble más alto**, que lo coloca boca arriba en el centro de la mesa: el 6-6 si alguien lo tiene; si no, el 5-5, luego el 4-4, y así sucesivamente. Después, el turno pasa al jugador de la izquierda.",
        },
        {
          type: "p",
          text: "Con dos jugadores quedan 14 fichas en el pozo, así que a veces nadie tiene ningún doble. Cada casa lo resuelve a su manera: unos vuelven a revolver, otros dejan salir a la ficha que más puntos suma y otros roban una ficha cada uno para decidir quién empieza. En GameLake sale la ficha que más puntos suma.",
        },
      ],
    },
    {
      heading: "Cómo se juega: casar los extremos",
      blocks: [
        {
          type: "p",
          text: "En tu turno, coloca **una ficha** que tenga un número igual a uno de los dos extremos abiertos. Ponla a continuación, de modo que las mitades iguales se toquen. La otra mitad de la ficha pasa a ser el nuevo extremo abierto.",
        },
        {
          type: "p",
          text: "**Los dobles se colocan atravesados**, en perpendicular a la fila en vez de a lo largo. Un doble no cambia el número de ese extremo: si pones el 2-2 sobre un 2, el extremo sigue siendo un 2.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 6],
              [6, 6],
              [6, 2],
              [2, 2],
              [2, 5],
            ],
            ends: true,
            hand: [
              [5, 1],
              [4, 0],
              [3, 1],
            ],
            fits: [0, 1],
            handLabel: "Tus fichas",
          },
          alt: "Una fila de fichas de dominó: 4-6, el doble 6-6 atravesado, 6-2, el doble 2-2 atravesado y 2-5. Unos círculos verde lima marcan los extremos abiertos: 4 a la izquierda y 5 a la derecha. Debajo, una mano de tres fichas: el 5-1 y el 4-0 llevan un aro verde lima; el 3-1, no.",
          caption:
            "La partida empezó con el 6-6 y todas las mitades que se tocan coinciden. Los extremos abiertos son el 4 y el 5, así que el 5-1 entra por la derecha y el 4-0 por la izquierda. El 3-1 todavía no se puede jugar.",
        },
      ],
    },
    {
      heading: "Cuando no puedes jugar: robar o pasar",
      blocks: [
        {
          type: "p",
          text: "Tarde o temprano te tocará no tener ninguna ficha que case con los extremos. Lo que pasa entonces depende de la modalidad.",
        },
        {
          type: "ul",
          items: [
            "**Dominó de robar**: toma fichas del pozo de una en una hasta que te salga una que puedas jugar, y juégala. Si el pozo está vacío, pasas. (Algunos reglamentos dejan siempre las dos últimas fichas en el pozo sin robarlas.)",
            "**Dominó de bloqueo**: no se roba nunca. El pozo se queda boca abajo toda la ronda y, si no puedes jugar, simplemente pasas.",
          ],
        },
        {
          type: "p",
          text: "El dominó de robar es más amable para empezar, porque casi nunca te quedas atascado mucho tiempo. El de bloqueo es más ajustado: cada vez que pasas le regalas un turno al rival, así que cerrarle sus números importa mucho más.",
        },
      ],
    },
    {
      heading: "Cómo se cuentan los puntos y quién gana",
      blocks: [
        {
          type: "p",
          text: "Una ronda puede terminar de dos maneras:",
        },
        {
          type: "ol",
          items: [
            "**Alguien se queda sin fichas** (domina). El primero que coloca su última ficha gana la ronda y se anota la suma de los puntos que quedan en las manos de los demás jugadores.",
            "**El juego se tranca.** Nadie puede jugar (y, en el dominó de robar, el pozo ya no ayuda). Cada uno cuenta los puntos de su mano y **gana quien tiene menos**. Si hay empate en el total más bajo, nadie puntúa esa ronda.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 5],
              [3, 1],
              [2, 0],
            ],
            handLabel: "Fichas de Hops: 11 + 4 + 2 = 17 puntos",
          },
          alt: "Tres fichas de dominó que quedan en una mano: 6-5, 3-1 y 2-0, que suman 17 puntos.",
          caption:
            "Te has quedado sin fichas primero y a Hops le quedan estas tres, así que te anotas 17 puntos. La mayoría vienen del 6-5, del que nunca consiguió deshacerse.",
        },
        {
          type: "p",
          text: "Se juegan rondas seguidas y se van sumando los puntos. Lo habitual con dos jugadores es jugar a **100 puntos**. Los detalles cambian según el reglamento: en algunos, quien gana una ronda trancada se anota solo la diferencia entre las dos manos y no toda la mano del perdedor, y las partidas de tres o cuatro jugadores suelen jugarse a 61.",
        },
      ],
    },
    {
      heading: "Cómo jugar dominó de 2 jugadores en GameLake",
      blocks: [
        {
          type: "p",
          text: "[El dominó de GameLake](/es/juegos/domino/) es para dos jugadores: tú contra Hops, la tortuga. Cada uno recibe 7 fichas de un juego doble seis y las otras 14 forman el pozo. Sale el doble más alto o, si ninguno de los dos tiene doble, la ficha que más puntos suma.",
        },
        {
          type: "ul",
          items: [
            "**Robar o Bloqueo.** Por defecto se juega a robar. Toca el botón de reglas para cambiar a Bloqueo, donde pasas en lugar de robar.",
            "**Fácil, Medio o Difícil.** En Fácil se juega a 50 puntos; en Medio y Difícil, a 100. En Difícil, Hops recuerda en qué números no pudiste jugar.",
            "**Jugar una ficha.** Las fichas que entran se levantan en tu mano. Toca una o arrástrala a un extremo; si cabe en los dos, toca el extremo que quieras.",
            "**Puntos.** Si te quedas sin fichas primero, te anotas los puntos de la mano de Hops. En una ronda trancada gana la mano que menos suma y se anota los puntos de la otra; si hay empate, nadie puntúa.",
            "**Enséñame.** ¿Te has atascado? Pulsa Enséñame y Hops resalta una buena ficha y te explica por qué, por ejemplo, porque te quitas una ficha pesada o le dejas un número que él no puede casar.",
          ],
        },
      ],
    },
    {
      heading: "Consejos de estrategia para principiantes",
      blocks: [
        {
          type: "h3",
          text: "1. Suelta pronto las fichas pesadas",
        },
        {
          type: "p",
          text: "Si tu rival se queda sin fichas primero, cada punto de tu mano cuenta para él. Quedarte al final con fichas como el 6-6, el 6-5 o el 5-5 sale caro, así que, en igualdad de condiciones, juégalas mientras puedas.",
        },
        {
          type: "h3",
          text: "2. No te guardes los dobles",
        },
        {
          type: "p",
          text: "Una ficha normal puede casar con dos números distintos, pero un doble solo con uno. Por eso los dobles son las fichas que más fácilmente se te quedan atascadas en la mano. Juégalos en cuanto tengas ocasión.",
        },
        {
          type: "h3",
          text: "3. Mantén variedad de números",
        },
        {
          type: "p",
          text: "Cuantos más números distintos tengas, más fácil es que puedas casar el extremo que te deje el rival. Si puedes elegir entre dos fichas, piensa en lo que cada una te deja en la mano, no solo en lo que pone sobre la mesa.",
        },
        {
          type: "h3",
          text: "4. Haz que los extremos sean tus números",
        },
        {
          type: "p",
          text: "Si tienes tres o cuatro fichas con un 3, intenta dejar un 3 como extremo abierto. Podrás seguir respondiendo a ese número y es menos probable que tu rival tenga uno.",
        },
        {
          type: "h3",
          text: "5. Fíjate en cuándo roba o pasa tu rival",
        },
        {
          type: "tip",
          text: "Cuando tu rival roba o pasa, en ese momento **no tenía ninguna ficha que casara con los extremos**. Intenta volver a dejar esos números abiertos para obligarle a robar o pasar otra vez.",
        },
      ],
    },
    {
      heading: "Otras modalidades de dominó",
      blocks: [
        {
          type: "p",
          text: "Las modalidades de robar y de bloqueo son el punto de partida clásico, pero con las mismas fichas se juega a muchas otras cosas. El **tren mexicano** usa juegos más grandes y da a cada jugador su propio tren de fichas, y en el **dominó a los cincos** (o \"muggins\") se ganan puntos durante la partida cada vez que los extremos suman un múltiplo de cinco. Cuando domines lo de casar extremos y contar puntos, te resultarán fáciles de aprender.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas fichas de dominó le tocan a cada jugador?",
      "Con dos jugadores, cada uno toma 7 fichas de un juego doble seis y las otras 14 forman el pozo. Con tres o cuatro jugadores, la mayoría de reglamentos reparten 5 a cada uno, aunque algunos reparten 6 o 7, así que conviene acordarlo antes de empezar.",
    ],
    [
      "¿Quién sale primero en el dominó?",
      "El jugador que tiene el doble más alto, empezando por el 6-6, lo coloca primero. Si nadie tiene un doble, cada casa tiene su regla; en GameLake sale la ficha que más puntos suma.",
    ],
    [
      "¿Qué haces si no puedes poner ninguna ficha?",
      "En el dominó de robar tomas fichas del pozo hasta que una encaje, y solo pasas cuando el pozo está vacío. En el dominó de bloqueo, simplemente pasas.",
    ],
    [
      "¿Cómo se cuentan los puntos en el dominó?",
      "Quien se queda sin fichas primero se anota los puntos que quedan en las manos de los demás jugadores. Si el juego se tranca, gana la ronda la mano que menos suma. Gana la partida el primero que llega a la meta, normalmente 100 puntos.",
    ],
    [
      "¿Cómo se juegan los dobles en el dominó?",
      "Los dobles se colocan atravesados en la fila. No cambian el número de ese extremo, así que después de un 4-4 el extremo abierto sigue siendo un 4.",
    ],
    [
      "¿Se puede jugar al dominó entre 2 personas?",
      "Sí. El dominó de dos jugadores es el clásico: 7 fichas cada uno, 14 en el pozo y a 100 puntos. En GameLake puedes jugar gratis uno contra uno contra Hops, la tortuga.",
    ],
  ],
  related: ["how-to-play-ludo", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
