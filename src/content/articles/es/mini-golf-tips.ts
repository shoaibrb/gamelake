import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "trucos-minigolf",
  game: "minigolf",
  title: "Trucos de minigolf: cómo mejorar y ganar",
  seoTitle: "Trucos de minigolf: cómo mejorar y ganar | GameLake",
  description:
    "Trucos de minigolf para bajar tu resultado: controla la fuerza, rebota en paredes, lee las cuestas, calcula molinos y troncos y evita el agua.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para mejorar en el minigolf, controla antes que nada la **fuerza**: una bola que llega despacio entra, una rápida salta por encima del hoyo. Usa las **paredes** para rebotar la bola (sale de la pared con el mismo ángulo con el que llega), lee las **cuestas** antes de golpear, calcula el **momento** de los molinos y los obstáculos que se mueven y juega **seguro** lejos del agua. Dos golpes siempre son mejor que un chapuzón.",
  sections: [
    {
      heading: "1. Primero la fuerza, luego la puntería",
      blocks: [
        {
          type: "p",
          text: "La mayoría de los golpes se pierden por la fuerza, no por la dirección. El hoyo solo atrapa una bola que rueda despacio, y cuanto más despacio rueda, más parte del hoyo puede aprovechar: un golpe suave que va un poco torcido todavía puede caer dentro, mientras que uno rápido que va justo al centro puede saltar el hoyo y seguir de largo.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 272, power: 70 }],
              },
              alt: "Un hoyo recto con paredes. Una línea de puntos verde lima va desde la salida recta hacia arriba hasta el hoyo.",
              caption: "Llega despacio: la bola entra.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 271, power: 77.5, tone: "bad" }],
              },
              alt: "El mismo hoyo. Una línea de puntos naranja sube, pasa por encima del hoyo y se para más allá, cerca de la pared del fondo.",
              caption:
                "Un poco más fuerte por la misma línea: salta por encima del hoyo.",
            },
          ],
        },
        {
          type: "p",
          text: "Intenta que, si falla, la bola se quede uno o dos largos de bola por detrás del hoyo. Así hasta el fallo te deja un toquecito fácil. Los buenos jugadores lo hacen siempre para no necesitar tres golpes en el green.",
        },
      ],
    },
    {
      heading: "2. Rebota en las paredes",
      blocks: [
        {
          type: "p",
          text: "Cuando el hoyo está detrás de una esquina, no intentes colarte por el borde. Usa la pared como un espejo: la bola sale con el mismo ángulo con el que entra. Busca un punto de la pared que quede a medio camino entre tú y el hoyo (como en un espejo), apunta ahí y deja que la pared haga el giro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "m5",
            shots: [{ angle: 227, power: 95 }],
          },
          alt: "Un hoyo de piedra con paredes y un bloque de muro en el centro que tapa el hoyo. Una línea de puntos verde lima va de la salida a la pared izquierda, rebota y rodea el bloque hasta meterse en el hoyo.",
          caption:
            "El bloque tapa el hoyo, así que rebota en la pared izquierda: la bola sale con el mismo ángulo y rueda rodeándolo hasta el hoyo.",
        },
        {
          type: "tip",
          text: "La bola pierde un poco de velocidad en cada rebote, así que un tiro con dos rebotes necesita bastante más fuerza que un golpe recto de la misma distancia.",
        },
      ],
    },
    {
      heading: "3. Lee la cuesta antes de golpear",
      blocks: [
        {
          type: "p",
          text: "Las rampas y las cuestas empujan la bola hacia abajo todo el tiempo que está sobre ellas. Cuesta arriba hace falta más fuerza de la que parece, y si te quedas corto la bola vuelve rodando. Cuesta abajo hace falta mucha menos. Cuando la cuesta cruza tu línea, apunta por el lado alto y deja que la pendiente baje la bola hasta el hoyo.",
        },
        {
          type: "p",
          text: "En GameLake, las flechas pintadas en una cuesta muestran hacia dónde empuja, y se deslizan despacio cuesta abajo.",
        },
      ],
    },
    {
      heading: "4. Calcula el momento de molinos y obstáculos",
      blocks: [
        {
          type: "p",
          text: "Las aspas del molino y los troncos que se mueven devuelven la bola si están en medio cuando llega. No golpees en cuanto estés listo: mira el obstáculo dar una vuelta, cuenta el ritmo y golpea para que la bola llegue al hueco justo después de que haya pasado un aspa o el tronco. Recuerda que la bola tarda un momento en llegar.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 85,
                shots: [{ angle: 242.5, power: 87.5, tick: 0 }],
              },
              alt: "Un hoyo con paredes y un tronco que se desliza de lado a lado por el centro. Una línea de puntos verde lima va de la salida a la pared izquierda, rebota hacia arriba por detrás del tronco y entra en el hoyo.",
              caption:
                "Con un rebote en la pared izquierda, la bola pasa junto al tronco y entra.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 69,
                shots: [{ angle: 257, power: 87.5, tick: 0, tone: "bad" }],
              },
              alt: "El mismo hoyo. Una línea de puntos naranja va desde la salida hasta el tronco y vuelve hacia la salida.",
              caption:
                "Recto hacia arriba en el mismo momento: el tronco está en medio y la devuelve.",
            },
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 72,
                rows: [2, 10],
                shots: [{ angle: 242, power: 72.5, tick: 0 }],
              },
              alt: "Un hoyo dividido por un muro de piedra con el eje de un molino en el centro y un hueco a cada lado. Una línea de puntos verde lima se cuela por el hueco izquierdo entre las aspas.",
              caption:
                "En el momento justo, la bola se cuela por el hueco entre las aspas.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 67,
                rows: [2, 10],
                shots: [{ angle: 244, power: 47.5, tick: 0, tone: "bad" }],
              },
              alt: "El mismo molino. Una línea de puntos naranja más suave llega al hueco cuando baja un aspa y la bola sale rebotada.",
              caption:
                "Más lenta, así que llega más tarde: un aspa llega antes y la devuelve.",
            },
          ],
        },
      ],
    },
    {
      heading: "5. Juega seguro junto al agua",
      blocks: [
        {
          type: "p",
          text: "El agua te cuesta el golpe y otro de penalización, y vuelves a jugar desde el mismo sitio. Cuando la línea al hoyo va junto a un borde abierto, suele ser mejor dejar la bola en el centro seguro del green y hacer dos golpes que jugártela a uno. Guarda los tiros atrevidos para los hoyos rodeados de paredes.",
        },
        {
          type: "p",
          text: "Los muelles estrechos y los puentes de piedra son cuestión de puntería, así que tómate un momento para alinear bien la flecha. Los topes, en cambio, despiden la bola con fuerza: no golpees cerca de ellos si no quieres usarlos.",
        },
      ],
    },
    {
      heading: "6. Arena: rodéala o golpea más fuerte",
      blocks: [
        {
          type: "p",
          text: "La arena frena la bola en seco. Atravesarla casi nunca funciona, así que busca una línea que la rodee, muchas veces con un rebote en una pared lateral. Si acabas en la arena, golpea bastante más fuerte de lo normal para salir.",
        },
      ],
    },
    {
      heading: "7. Cómo preparar un hoyo en uno",
      blocks: [
        {
          type: "ul",
          items: [
            "**Elige tus hoyos.** El hoyo en uno es realista en hoyos cortos con la línea despejada o con un solo rebote. En hoyos largos con agua, juega a por el par.",
            "**Busca primero la línea** y luego calcula la fuerza. Imagina la bola parándose un poco más allá del hoyo.",
            "**Usa la pared del fondo.** En los hoyos con una pared justo detrás, una bola que va un poco rápida puede rebotar en ella y caer dentro igualmente.",
            "**Repite lo que funcionó.** En un recorrido que vuelves a jugar (como Fácil, Medio y Difícil en GameLake), recuerda el golpe que entró la última vez.",
          ],
        },
      ],
    },
    {
      heading: "8. Practica con Enséñame",
      blocks: [
        {
          type: "p",
          text: "En el [Minigolf](/es/juegos/minigolf/) de GameLake, pulsa **Enséñame** y Hops, la tortuga, prueba cientos de golpes con la física real del juego, se queda con los que siguen funcionando aunque te tiemble un poco la mano y dibuja en el campo la mejor línea y la mejor fuerza. También te dice por qué: «Rebota en la pared de la izquierda, para que vuelva rodando hacia el hoyo. Esa línea pasa junto al tronco». Toca **Golpear** para jugarlo (en los hoyos con troncos o molinos, Hops espera al momento que había calculado) y mira qué pasa; luego prueba el siguiente tú solo. Una ronda con Enséñame cuenta como práctica, así que no entra en tu récord ni en la clasificación.",
        },
        {
          type: "p",
          text: "Empieza en Fácil, donde una línea de puntos muestra por dónde empieza a rodar cada golpe, sube luego a Medio y Difícil, y prueba el recorrido Diario para comparar tu resultado con el de todos los demás. ¿Eres nuevo? Empieza por las [reglas del minigolf](/es/guias/reglas-del-minigolf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es el secreto del minigolf?",
      "Controlar la fuerza. Una bola que rueda despacio entra aunque vaya un poco torcida, mientras que una rápida salta por encima del hoyo. Intenta que se pare justo detrás del hoyo y usa las paredes para rebotar.",
    ],
    [
      "¿Cómo se hace un rebote en la pared en el minigolf?",
      "Piensa en la pared como en un espejo: la bola sale con el mismo ángulo con el que llega. Apunta al punto de la pared que manda la bola hacia el hoyo y añade un poco de fuerza por cada rebote.",
    ],
    [
      "¿Cómo se hace un hoyo en uno en el minigolf?",
      "Elige hoyos cortos con la línea despejada o un solo rebote fácil, busca primero la línea y luego golpea justo con la fuerza necesaria para que la bola se pare un poco más allá del hoyo. Una pared justo detrás del hoyo puede salvar una bola que va un poco rápida.",
    ],
    [
      "¿Cómo se pasa el molino?",
      "Mira cómo dan una vuelta las aspas y golpea para que la bola llegue al hueco justo después de que pase un aspa. En GameLake un aspa solo devuelve la bola, sin penalización.",
    ],
    [
      "¿Hay que golpear fuerte en el minigolf?",
      "Normalmente no. Los golpes firmes sirven cuesta arriba, para salir de la arena o en rebotes largos, pero una bola demasiado rápida salta por encima del hoyo y puede acabar en el agua.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
