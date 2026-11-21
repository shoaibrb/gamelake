import type { TranslatedArticle } from "../types";

/** The original layout: eight rows, two each of four colours (drawn here as GameLake bricks). */
const classic = [
  "............",
  "............",
  "aaaaaaaaaaaa",
  "aaaaaaaaaaaa",
  "ffffffffffff",
  "ffffffffffff",
  "bbbbbbbbbbbb",
  "bbbbbbbbbbbb",
  "cccccccccccc",
  "cccccccccccc",
];

const article: TranslatedArticle = {
  source: "brick-breaker-history",
  slug: "historia-brick-breaker",
  game: "brickbreaker",
  title: "Historia de Brick Breaker: de las recreativas de los 70 al móvil",
  seoTitle: "Historia de Brick Breaker: ¿quién lo inventó? | GameLake",
  description:
    "El origen de los juegos de romper ladrillos: el arcade de 1976, el prototipo de Steve Wozniak, el multibola, los potenciadores y el juego de móvil.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "El primer juego de romper ladrillos fue un arcade lanzado en **mayo de 1976**, diseñado por **Nolan Bushnell y Steve Bristow**, con un primer prototipo construido por **Steve Wozniak** con ayuda de Steve Jobs. Convirtió el juego de palas para dos jugadores en un juego en solitario contra un muro de ladrillos. El multibola llegó en 1978, los potenciadores en los años 80, y una versión para móvil de 1999 le dio al género el nombre que más se usa hoy: brick breaker.",
  sections: [
    {
      heading: "El arcade original de 1976",
      blocks: [
        {
          type: "p",
          text: "Atari lanzó Breakout en los salones recreativos en mayo de 1976. Sus diseñadores, Nolan Bushnell y Steve Bristow, querían una versión para un solo jugador de los juegos de palas y pelota que habían hecho famosa a la empresa: en lugar de un segundo jugador, juegas contra un muro.",
        },
        {
          type: "p",
          text: "El muro tenía **ocho filas** de ladrillos, dos filas de cada color, amarillo, verde, naranja y rojo, de abajo arriba. Los ladrillos de las filas bajas valían menos que los de arriba. La pantalla en sí era en blanco y negro: los colores salían de tiras de película de color pegadas sobre el monitor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: classic,
            ball: [70, 230],
            paddle: 150,
            maxWidth: 320,
          },
          alt: "Un tablero con ocho filas completas de ladrillos: dos filas rosas arriba, luego dos naranjas, dos verdes y dos amarillas abajo, con la bola y la pala debajo.",
          caption:
            "La disposición original de ocho filas (dos filas de cada uno de cuatro colores), dibujada con los ladrillos de cafetería de GameLake.",
        },
        {
          type: "p",
          text: "También introdujo reglas que los juegos de romper ladrillos siguen usando. La bola se aceleraba durante la partida (tras un número fijo de golpes y al llegar por primera vez a las filas de arriba), y en cuanto la bola atravesaba el muro hasta el techo, la pala se encogía a la mitad.",
        },
      ],
    },
    {
      heading: "¿Quién construyó el primer prototipo?",
      blocks: [
        {
          type: "p",
          text: "La parte más conocida de la historia es el prototipo. Steve Wozniak, que entonces trabajaba en Hewlett-Packard, lo diseñó con la ayuda de su amigo Steve Jobs, que trabajaba en la empresa de recreativas. El trato pagaba un bonus por cada chip que el diseño ahorrara por debajo de 50. El diseño de Wozniak usaba unos 44 chips, poquísimos, pero estaba tan apretado que era difícil de fabricar, y la máquina de producción acabó usando unos 100.",
        },
        {
          type: "p",
          text: "Cómo se repartió el dinero se convirtió en una anécdota famosa: Wozniak contó más tarde que recibió 350 dólares y que creía que la cantidad acordada era de 700. En abril de 1976, unas semanas antes de que saliera el juego, los dos Steves fundaron Apple.",
        },
      ],
    },
    {
      heading: "Multibola, potenciadores y los años 80",
      blocks: [
        {
          type: "ul",
          items: [
            "**1978**: una secuela añadió el juego con más de una bola a la vez, el antepasado de todos los potenciadores de multibola.",
            "**1978**: una versión para consola doméstica llevó el juego a los salones de casa.",
            "**1986**: Arkanoid, de Taito, convirtió la pala en una nave espacial y añadió cápsulas que caían y cambiaban el juego: una pala más larga, una bola más lenta, una pala pegajosa, bolas extra y láseres. Esa lista sigue siendo el juego de potenciadores estándar de los juegos de romper ladrillos.",
          ],
        },
        {
          type: "p",
          text: "En Japón todo el género se llama simplemente «romper bloques» (*burokku kuzushi*), y desde finales de los 80 salieron cientos de versiones para ordenadores domésticos y consolas, con niveles diseñados a mano, ladrillos duros que necesitan varios golpes y ladrillos que no se pueden romper.",
        },
      ],
    },
    {
      heading: "Cómo los móviles lo convirtieron en «brick breaker»",
      blocks: [
        {
          type: "p",
          text: "Hacia 1999, una versión llamada Brick Breaker venía instalada en los dispositivos BlackBerry, y para mucha gente fue el primer juego de romper ladrillos que jugó. Desde entonces «brick breaker» se ha convertido en el nombre habitual de todo este tipo de juegos, junto a «block breaker» y, en español, «rompe ladrillos» o «rompebloques».",
        },
        {
          type: "p",
          text: "Los buscadores también se sumaron: en mayo de 2013, por el 37.º aniversario del original, Google convirtió los resultados de su búsqueda de imágenes en un muro de ladrillos jugable.",
        },
      ],
    },
    {
      heading: "Qué conserva la versión de GameLake y qué añade",
      blocks: [
        {
          type: "table",
          head: ["Idea", "De dónde viene", "En GameLake"],
          rows: [
            [
              "Pala que dirige la bola",
              "1976",
              "El punto de la pala fija el ángulo",
            ],
            [
              "Bola que se acelera",
              "1976",
              "Un poco más rápida en los niveles avanzados; una cápsula de Bola rápida que esquivar",
            ],
            [
              "Filas de ladrillos de colores",
              "1976",
              "Ladrillos en tonos pastel, cada color con su figura",
            ],
            ["Más de una bola", "1978", "Potenciador Tres bolas"],
            [
              "Potenciadores que caen",
              "1986",
              "Pala ancha, Tres bolas, Bola lenta, Pala pegajosa, Láser, Bola de fuego, Escudo, Imán",
            ],
            [
              "Ladrillos duros e irrompibles",
              "Años 80",
              "Acero (2 golpes), cristal (3 golpes), muros que no se rompen",
            ],
          ],
        },
        {
          type: "p",
          text: "Además, GameLake añade cosas que las recreativas no podían tener: niveles sin fin con objetivos y estrellas, un jefe cada 10 niveles, cadenas de TNT, un nivel Diario nuevo cada día, combos de hasta ×5, un modo Enséñame en el que Hops muestra dónde atrapar la bola y carreras online contra un amigo en los mismos niveles.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Quién inventó el juego de romper ladrillos?",
      "El primero fue un arcade de mayo de 1976, diseñado por Nolan Bushnell y Steve Bristow. Steve Wozniak construyó el primer prototipo, con ayuda de Steve Jobs.",
    ],
    [
      "¿Cuándo salieron los juegos de romper ladrillos?",
      "El arcade original salió en mayo de 1976. Una secuela con multibola llegó en 1978, los potenciadores se hicieron estándar en 1986 y una versión para móvil llamada Brick Breaker apareció hacia 1999.",
    ],
    [
      "¿Por qué se llama brick breaker?",
      "Porque rompes un muro de ladrillos («brick» en inglés) con una bola que rebota. El nombre se convirtió en la palabra habitual para el género después de que un juego de móvil con ese nombre viniera instalado en muchos teléfonos; también se le llama block breaker o, en español, rompe ladrillos.",
    ],
    [
      "¿Cuáles eran los colores originales de los ladrillos?",
      "Ocho filas: dos de cada color, amarillo, verde, naranja y rojo, de abajo arriba. La pantalla era en blanco y negro, así que los colores salían de una película de color sobre el monitor.",
    ],
    [
      "¿Dónde puedo jugar gratis a un juego de romper ladrillos?",
      "Aquí mismo, en GameLake: Brick Breaker se juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-tips",
    "snake-game-history",
    "minesweeper-rules-and-history",
  ],
};

export default article;
