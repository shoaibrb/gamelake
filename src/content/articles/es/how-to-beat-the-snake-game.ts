import type { TranslatedArticle } from "../types";

/** A zigzag route across whole rows, from `from` (a row the head is on) for `rows` rows. */
function zigzag(startX: number, row: number, dir: 1 | -1, rows: number) {
  const out: string[] = [];
  let x = startX;
  let d = dir;
  for (let y = row; y < row + rows; y++) {
    while (x >= 0 && x <= 14) {
      out.push(`${x},${y}`);
      x += d;
    }
    x -= d;
    d = d === 1 ? -1 : 1;
    if (y + 1 < row + rows) out.push(`${x},${y + 1}`);
    x += d;
  }
  return out;
}

const article: TranslatedArticle = {
  source: "how-to-beat-the-snake-game",
  slug: "como-ganar-snake",
  game: "snake",
  title: "Cómo ganar en Snake, el juego de la serpiente: trucos para un récord",
  seoTitle: "Trucos para el juego de la serpiente (Snake) | GameLake",
  description:
    "Cómo ganar en Snake y batir tu récord: pégate a los bordes, gira antes, no entres en huecos más pequeños que tu cuerpo, sigue tu cola y usa los combos.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En Snake se gana creciendo y sumando puntos antes de chocar, y una partida perfecta llena todo el tablero. Ve por los **bordes** y deja libre el centro, **gira con antelación** en lugar de en la última casilla, no te metas nunca en un **hueco más pequeño que tu cuerpo** y, cuando seas larga, **sigue tu cola**. En GameLake, comer rápido sube el combo hasta ×5.",
  sections: [
    {
      heading: "¿Qué significa ganar en Snake?",
      blocks: [
        {
          type: "p",
          text: "Snake no tiene último nivel. Todas las partidas terminan cuando la serpiente choca, así que ganar significa superar una meta: tu mejor puntuación, una longitud o la meta definitiva, llenar todas las casillas del tablero.",
        },
        {
          type: "p",
          text: "En GameLake la serpiente empieza con 3 casillas de largo en un tablero de 15×15. Llega a una longitud de **10** y la partida cuenta como victoria (una estrella); con **18** consigues dos estrellas y con **30**, tres. Una partida perfecta llenaría las 225 casillas.",
        },
      ],
    },
    {
      heading: "Cómo se puntúa en GameLake",
      blocks: [
        {
          type: "table",
          head: ["Comida", "Puntos", "Crecimiento"],
          rows: [
            ["Manzana o baya", "10", "+1 casilla"],
            [
              "Pera dorada",
              "50",
              "+3 casillas (desaparece a los 7 segundos más o menos)",
            ],
          ],
        },
        {
          type: "p",
          text: "Después los puntos se multiplican dos veces. La velocidad los multiplica **×1 en Fácil, ×2 en Medio y ×3 en Difícil**. Y si vuelves a comer antes de **3,5 segundos** desde el último bocado, tu combo sube uno, hasta un máximo de **×5**. Una pera dorada en Difícil con combo ×5 vale 50 × 3 × 5 = **750 puntos**, lo mismo que 75 manzanas normales en Fácil.",
        },
        {
          type: "table",
          head: ["Velocidad", "Movimientos por segundo al empezar", "Bordes"],
          rows: [
            ["Fácil", "unos 7", "Se atraviesan"],
            ["Medio", "unos 9", "Se atraviesan"],
            ["Difícil", "unos 12", "Paredes sólidas"],
          ],
          caption:
            "Además, la serpiente acelera un poco por cada 5 casillas que crece.",
        },
      ],
    },
    {
      heading: "Truco 1: ve pegada a los bordes y deja libre el centro",
      blocks: [
        {
          type: "p",
          text: "La mayoría de choques ocurren cuando el propio cuerpo de la serpiente parte el tablero en espacios pequeños. Si vas por los bordes y vuelves a ellos después de cada bocado, tu cuerpo queda por fuera y el centro sigue siendo una gran zona abierta. La comida siempre aparece en una casilla vacía, así que entra a por ella y vuelve a salir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "0,9",
              "0,10",
              "0,11",
              "0,12",
              "0,13",
              "0,14",
              "1,14",
              "2,14",
              "3,14",
              "4,14",
              "5,14",
              "6,14",
              "7,14",
              "8,14",
              "9,14",
              "10,14",
            ],
            food: [
              { at: "6,4", kind: "apple" },
              { at: "11,8", kind: "berry" },
            ],
            path: [
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "1,4",
              "2,4",
              "3,4",
              "4,4",
              "5,4",
              "6,4",
            ],
          },
          alt: "Un tablero de 15 por 15 con paredes. La serpiente está a lo largo del borde de abajo y sube por el borde izquierdo, con la cabeza hacia arriba. Una línea de puntos sube por el borde izquierdo y luego cruza hasta una manzana cerca del centro de arriba. El centro del tablero está vacío.",
          caption:
            "El cuerpo recorre los bordes, así que el centro sigue libre. Planea el giro hacia la manzana unas casillas antes.",
        },
      ],
    },
    {
      heading: "Truco 2: gira antes, no en la comida",
      blocks: [
        {
          type: "p",
          text: "A toda velocidad, la última casilla antes de una pared o de tu cuerpo es el peor sitio para decidir adónde ir. Elige tu camino cuando todavía estés a unas casillas: en qué fila o columna vas a girar y hacia dónde irás después del bocado.",
        },
        {
          type: "p",
          text: "Para un giro en U rápido, pulsa los dos giros uno detrás de otro (por ejemplo, arriba y luego izquierda). GameLake recuerda hasta tres giros en orden, así que un doble toque rápido se convierte en un giro en U limpio en lugar de un choque. Un giro directamente hacia atrás, contra tu propio cuello, se ignora.",
        },
      ],
    },
    {
      heading: "Truco 3: no entres nunca en un hueco más pequeño que tu cuerpo",
      blocks: [
        {
          type: "p",
          text: "Esta es la regla que decide las partidas largas. Antes de girar hacia un espacio cerrado, cuenta más o menos sus casillas. Si el espacio es más pequeño que tu serpiente, te quedarás sin sitio antes de que tu cola se aparte y abra una salida. Gira hacia el otro lado, aunque la comida esté dentro del hueco.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            walls: true,
            body: [
              "9,6",
              "8,6",
              "7,6",
              "6,6",
              "5,6",
              "5,7",
              "5,8",
              "5,9",
              "4,9",
              "3,9",
              "2,9",
              "1,9",
              "0,9",
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "0,3",
              "0,2",
              "1,2",
              "2,2",
              "3,2",
              "4,2",
            ],
            danger: ["9,7"],
            path: ["9,5", "9,4", "9,3"],
          },
          alt: "Un tablero de 10 por 10 con paredes. Una serpiente de 24 casillas va desde arriba a la izquierda, baja por el borde izquierdo, recorre el de abajo y sube y cruza hasta que su cabeza queda junto a la pared derecha. Debajo de la cabeza hay un hueco cerrado de 12 casillas vacías en la esquina inferior derecha, con la entrada rodeada en naranja. Una línea de puntos muestra la cabeza girando hacia arriba.",
          caption:
            "Una serpiente de 24 casillas no puede sobrevivir en un hueco de 12: su cola no tiene tiempo de abrir una salida. Gira hacia arriba.",
        },
      ],
    },
    {
      heading: "Truco 4: sigue tu cola cuando seas larga",
      blocks: [
        {
          type: "p",
          text: "La cola es la única parte de la serpiente que siempre se aparta. En GameLake incluso puedes moverte a la casilla que está dejando tu cola, porque está libre cuando llega tu cabeza (salvo que acabes de comer, porque entonces la cola se queda quieta un paso mientras creces). Cuando estés encerrada, perseguir tu cola te da tiempo hasta que el espacio vuelva a abrirse.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: [
              "4,4",
              "4,5",
              "4,6",
              "5,6",
              "6,6",
              "6,5",
              "6,4",
              "6,3",
              "5,3",
              "4,3",
            ],
            path: ["4,3", "5,3", "6,3"],
            food: [{ at: "8,1", kind: "berry" }],
          },
          alt: "Una serpiente de 10 casillas enrollada en un pequeño círculo, con la cabeza apuntando hacia arriba, a la casilla donde está la punta de su cola. Una línea de puntos sigue la cola alrededor del círculo.",
          caption:
            "Moverte a la casilla que deja tu cola es seguro, así que un círculo cerrado puede dar vueltas mientras esperas una salida.",
        },
      ],
    },
    {
      heading: "Truco 5: aprovecha los bordes en Fácil y Medio",
      blocks: [
        {
          type: "p",
          text: "En Fácil y Medio no hay paredes: si sales por un lado, vuelves a entrar por el lado contrario. Eso convierte el tablero en un circuito y te da atajos. La comida cerca del borde derecho puede estar más cerca yendo a la izquierda a través del borde. Recuerda que tu cuerpo también da la vuelta, así que mira el otro lado antes de cruzar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: ["1,4", "0,4", "9,4", "8,4", "7,4", "7,5", "7,6"],
            food: [{ at: "3,4", kind: "apple" }],
            path: ["2,4", "3,4"],
          },
          alt: "Un tablero de 10 por 10 sin paredes. La cabeza de la serpiente está cerca del borde izquierdo y el resto de su cuerpo sigue en el borde derecho, porque acaba de atravesar el lado del tablero. Hay una manzana dos casillas por delante de la cabeza.",
          caption:
            "Dar la vuelta: la serpiente salió por el borde derecho y volvió a entrar por el izquierdo, justo al lado de la manzana.",
        },
      ],
    },
    {
      heading: "Truco 6: ve a por la pera solo si el camino está despejado",
      blocks: [
        {
          type: "p",
          text: "A veces aparece una pera dorada después de comer. Vale lo que cinco manzanas, te hace crecer tres casillas y mantiene tu combo, pero desaparece a los siete segundos más o menos. Ve a por él cuando el camino esté abierto. Colarte por un hueco estrecho para alcanzarlo es la forma clásica de tirar por la borda una partida larga, sobre todo porque te alarga tres casillas de golpe.",
        },
      ],
    },
    {
      heading: "La ruta en zigzag para una partida casi perfecta",
      blocks: [
        {
          type: "p",
          text: "Las serpientes muy largas necesitan una ruta fija. La más segura barre el tablero por filas, de un lado a otro como quien corta el césped, para que el cuerpo quede siempre en líneas paralelas ordenadas y nunca haya un hueco donde caer. Es lenta, así que perderás combos, pero así se juegan las partidas más largas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "9,1",
              "10,1",
              "11,1",
              "12,1",
              "13,1",
              "14,1",
              "14,0",
              "13,0",
              "12,0",
              "11,0",
              "10,0",
              "9,0",
              "8,0",
              "7,0",
              "6,0",
            ],
            food: [{ at: "4,5", kind: "apple" }],
            path: zigzag(8, 1, -1, 5),
          },
          alt: "Un tablero de 15 por 15 con paredes. La serpiente recorre hacia la derecha la fila de arriba, luego baja y vuelve hacia la izquierda por la segunda fila. Una línea de puntos continúa el patrón de ida y vuelta por las filas siguientes.",
          caption:
            "Cortar el césped: filas enteras de ida y vuelta, para que el cuerpo nunca deje un hueco donde puedas quedar atrapada.",
        },
        {
          type: "p",
          text: "Un detalle en Difícil: el tablero de 15×15 tiene un número impar de casillas, y un circuito cerrado en una cuadrícula siempre recorre un número par. Así que ningún circuito puede cubrir las 225 casillas, y el final de una partida perfecta siempre necesita salirse un paso del patrón.",
        },
      ],
    },
    {
      heading: "Controles y otros pequeños trucos",
      blocks: [
        {
          type: "ul",
          items: [
            "**Gira** deslizando el dedo sobre el tablero, con las flechas o W, A, S, D, o con la cruceta de la pantalla.",
            "**Pausa** con el botón de pausa o con la barra espaciadora. El juego también se pausa solo si cambias de pestaña.",
            "**Empieza en Fácil.** Los pasos más lentos y los bordes que se atraviesan son el mejor sitio para aprender los hábitos de los bordes y la cola antes de las paredes de Difícil.",
            "Tu mejor puntuación se guarda para cada velocidad, así que compara siempre con la misma.",
          ],
        },
        {
          type: "p",
          text: "¿Te pica la curiosidad por saber de dónde viene el juego? Lee [la historia del juego de la serpiente](/es/guias/historia-juego-serpiente/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Se puede ganar de verdad en Snake?",
      "Solo llenando todo el tablero, que es dificilísimo. La mayoría de jugadores se pone como meta batir su propio récord o llegar a una longitud. En GameLake, una longitud de 10 cuenta como victoria.",
    ],
    [
      "¿Cuál es la mejor estrategia en Snake?",
      "Ve por los bordes, deja libre el centro, planea los giros con antelación, no entres nunca en un espacio más pequeño que tu cuerpo y sigue tu cola cuando seas larga.",
    ],
    [
      "¿Cómo se consigue una puntuación alta en Snake en GameLake?",
      "Juega en Medio o Difícil por el multiplicador ×2 o ×3, come con menos de 3,5 segundos entre bocados para subir el combo hasta ×5 y coge las peras doradas cuando el camino esté despejado.",
    ],
    [
      "¿La serpiente puede atravesar las paredes?",
      "En Fácil y Medio, sí: sale por el otro lado. En Difícil los bordes son paredes sólidas y chocar con una termina la partida.",
    ],
    [
      "¿La serpiente puede darse la vuelta sobre sí misma?",
      "No. Un giro directamente hacia atrás se ignora, así que no puedes chocar con tu cuello por pulsar la dirección equivocada.",
    ],
  ],
  related: ["snake-game-history", "how-to-win-2048", "bubble-shooter-tips"],
};

export default article;
