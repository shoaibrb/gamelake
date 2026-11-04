import type { TranslatedArticle } from "../types";

/** Your pits each one step further from the store need one more stone for an extra turn. */
const distances = { 0: "6", 1: "5", 2: "4", 3: "3", 4: "2", 5: "1" };

const article: TranslatedArticle = {
  source: "mancala-strategy",
  slug: "estrategia-mancala",
  game: "mancala",
  title: "Cómo ganar al Mancala: 8 consejos de estrategia",
  seoTitle: "Cómo ganar al Mancala: 8 consejos de estrategia | GameLake",
  description:
    "Estrategia de Mancala para ganar: encadena turnos extra, juega primero el hoyo junto al almacén, prepara capturas, protege tus montones y llega a 25.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para ganar al Mancala, **encadena turnos extra** jugando los hoyos cuyas piedras acaban justo en tu almacén, empezando por el hoyo **más cercano al almacén**. Prepara **capturas** con tus hoyos vacíos y no dejes nunca un montón grande frente a un hoyo vacío de tu rival. Lleva la cuenta: con 48 piedras en juego, **25 en tu almacén ganan la partida**.",
  sections: [
    {
      heading: "1. Cuenta la distancia de cada hoyo a tu almacén",
      blocks: [
        {
          type: "p",
          text: "En el Mancala todo empieza por una cuenta sencilla. Tus hoyos están a entre 1 y 6 pasos de tu almacén, contando desde la derecha: el hoyo que está junto al almacén está a 1 paso, y el más lejano, a 6. **Un hoyo cuyo número de piedras es igual a su distancia acaba justo en tu almacén**, y eso significa un turno extra. Antes de cada jugada, repasa tus seis hoyos en busca de estas coincidencias.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            labels: distances,
            good: [2, 4, 5],
          },
          alt: "Un tablero con los pasos hasta tu almacén escritos bajo cada uno de tus hoyos: 6, 5, 4, 3, 2, 1 de izquierda a derecha. Tres hoyos tienen un aro verde lima porque su número de piedras coincide: el tercero (4 piedras), el quinto (2) y el sexto (1).",
          caption:
            "Los números verde lima son los pasos hasta tu almacén. Tres hoyos coinciden exactamente (con aro), así que cada uno es un turno extra.",
        },
        {
          type: "p",
          text: "Los hoyos con **más** piedras que su distancia se pasan al lado de tu rival, y eso le regala piedras. Los hoyos con **menos** piedras se quedan en tu lado, lo que puede preparar una captura. Ninguna de las dos cosas es mala, pero los turnos extra salen de las coincidencias exactas.",
        },
      ],
    },
    {
      heading: "2. Encadena turnos extra empezando por la derecha",
      blocks: [
        {
          type: "p",
          text: "Cuando varios hoyos están listos, el **orden** importa. Cada hoyo que siembras deja una piedra en los hoyos que tiene a su derecha, y eso les cambia la cuenta. Por eso conviene jugar primero el hoyo listo **más cercano a tu almacén**: no toca a ninguno de los demás. Después, el siguiente, y así sucesivamente.",
        },
        {
          type: "p",
          text: "En el tablero de arriba, si juegas de derecha a izquierda consigues **cinco turnos seguidos**: el hoyo de 1 piedra, luego el de 2 piedras (que rellena el primero con exactamente 1 piedra), otra vez el de 1 piedra, después el de 4 piedras (que deja 1 en el último hoyo) y de nuevo el último hoyo. Son 5 piedras en tu almacén antes de hacer siquiera una jugada normal.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            sow: 2,
            bad: [4, 5],
          },
          alt: "El mismo tablero sembrando primero el tercer hoyo. Sus 4 piedras caen en los tres hoyos siguientes y en el almacén, así que el quinto hoyo ahora tiene 3 y el sexto 2: ninguno es ya un turno extra (con aro naranja).",
          caption:
            "Si juegas primero el hoyo de 4 piedras, todavía consigues un turno extra, pero añade una piedra a los dos hoyos listos de su derecha y estropea ambos.",
        },
      ],
    },
    {
      heading: "3. Abre con el tercer hoyo y luego con el sexto",
      blocks: [
        {
          type: "p",
          text: "Al principio todos los hoyos tienen 4 piedras, y el único hoyo que está a 4 pasos de tu almacén es tu **tercer hoyo por la izquierda**. Si lo juegas, la última piedra cae en tu almacén, así que repites turno con una piedra ya guardada. Una buena continuación es el **sexto hoyo** (el que está junto a tu almacén), que ahora tiene 5: guarda otra piedra y manda cuatro al lado de tu rival, lejos de tus propios hoyos. En Difícil, Hops también elige esta apertura clásica cuando calcula sus jugadas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "La posición inicial con tu tercer hoyo sembrado: sus cuatro piedras caen en los hoyos cuarto, quinto y sexto, y la última en tu almacén, marcado con un aro verde lima por el turno extra.",
          caption:
            "La primera jugada más conocida: 4 piedras, 4 pasos, turno extra.",
        },
      ],
    },
    {
      heading: "4. Prepara capturas con hoyos vacíos",
      blocks: [
        {
          type: "p",
          text: "Se captura cuando tu última piedra cae en un **hoyo vacío de tu lado** y el hoyo de enfrente tiene piedras. Las mejores capturas se preparan: un hoyo vacío frente a un **montón grande**, más un hoyo a su izquierda con justo las piedras necesarias para llegar hasta él.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Tu primer hoyo tiene 2 piedras y tu tercer hoyo está vacío, frente al hoyo de 5 de Hops. Al sembrar el primer hoyo, la última piedra cae en el tercero, que está vacío, y unas flechas naranjas llevan a tu almacén las 5 piedras de enfrente y la tuya.",
          caption:
            "2 piedras, 2 pasos, a un hoyo vacío frente a 5 piedras: una captura de 6.",
        },
        {
          type: "ul",
          items: [
            "Vacía un hoyo a propósito sembrándolo y, en tu siguiente turno, apunta otro hoyo hacia él.",
            "Un hoyo con **13 piedras** da la vuelta entera y cae otra vez en sí mismo, ya vacío: y captura desde lejos todo lo que se haya acumulado enfrente.",
            "Las capturas terminan tu turno, así que juega **primero** tus turnos extra y captura con la última jugada.",
          ],
        },
      ],
    },
    {
      heading: "5. Protege tus montones grandes",
      blocks: [
        {
          type: "p",
          text: "Tu rival busca las mismas capturas. Antes de terminar tu turno, revisa cada **hoyo vacío de su lado**: ¿tienes enfrente un montón grande y puede llegar ahí alguno de sus hoyos? Si es así, tienes dos soluciones.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 2, 0, 9, 3, 1, 8, 2, 1, 0, 3, 2, 2, 14],
            sow: 7,
            side: 1,
            bad: [3],
          },
          alt: "El hoyo de Hops en el extremo derecho de la fila de arriba tiene 2 piedras. Al sembrarlo, la última piedra cae en el hoyo vacío de Hops frente a tu hoyo de 9 piedras, y unas flechas naranjas llevan tus 9 piedras y la suya al almacén de Hops, a la izquierda.",
          caption:
            "Peligro: el hoyo de 2 piedras de Hops acaba en su hoyo vacío, justo frente a tus 9 piedras. Si lo dejas así, se lleva 10.",
        },
        {
          type: "ol",
          items: [
            "**Mueve el montón.** Si siembras las 9 piedras, se reparten por tu fila y por el lado de Hops, y una de ellas cae en su hoyo vacío.",
            "**Tápale el hueco.** Deja una piedra en el hoyo vacío que necesita (o en el hoyo desde el que sembraría, para que se pase de largo). Un hoyo que no está vacío no puede capturar.",
          ],
        },
        {
          type: "tip",
          text: "Si pulsas Enséñame en GameLake cuando un montón tuyo está en peligro, Hops ilumina el hoyo que debes jugar y te dice si con esa jugada pones el montón a salvo o le tapas el hueco.",
        },
      ],
    },
    {
      heading: "6. Vigila los turnos extra de tu rival",
      blocks: [
        {
          type: "p",
          text: "El truco de contar también le sirve a tu rival. Sus hoyos están a entre 1 y 6 pasos de **su** almacén, contando desde su derecha (tu izquierda). Si tiene varios hoyos listos para conseguir turnos extra, una piedra tuya puede estropearle la cuenta: al sembrar un hoyo que llega a su lado, se suma 1 a cada hoyo por el que pasa, de modo que un 2 listo se convierte en un 3 inútil.",
        },
      ],
    },
    {
      heading: "7. Acumula piedras al final y cuenta hasta 25",
      blocks: [
        {
          type: "p",
          text: "Cuando una fila queda vacía, la partida termina y las piedras que quedan en cada lado pasan a su dueño. Por eso, al final de la partida, **las piedras de tu lado valen casi tanto como las de tu almacén**, mientras que las que siembras en el lado de tu rival pueden acabar siendo suyas. Un plan habitual es dejar crecer un montón en uno de tus hoyos de la izquierda, lejos de tu almacén, y evitar las jugadas que alimentan la otra fila.",
        },
        {
          type: "p",
          text: "Ve llevando la cuenta. Hay 48 piedras, así que **25 en tu almacén son una victoria asegurada**: cuando llegues ahí, juega sobre seguro y limítate a impedir que tu rival capture. Si vas por detrás, busca una captura o una larga cadena de turnos extra; con jugadas lentas no vas a remontar.",
        },
      ],
    },
    {
      heading: "8. Piensa una jugada por adelantado con cada hoyo",
      blocks: [
        {
          type: "p",
          text: "Antes de decidirte, hazte tres preguntas sobre el hoyo que quieres jugar: **¿Dónde cae la última piedra?** (en el almacén, en un hoyo vacío o en algún sitio inofensivo). **¿Qué le da a mi rival?** (piedras en su lado, un hoyo listo, una captura). **¿Qué me deja para el próximo turno?** (un nuevo hoyo listo, un nuevo hoyo vacío al que apuntar). Jugar bien consiste, sobre todo, en hacer esto con los seis hoyos en cada turno.",
        },
        {
          type: "p",
          text: "Al principio es mucho que contar, y por eso el [Mancala de GameLake](/es/juegos/mancala/) muestra el número de piedras de cada hoyo y, mientras siembras, una cuenta en verde lima de las piedras que te quedan en la mano. Juega contra Hops en Fácil para practicar la cuenta, usa **Enséñame** cuando tengas dudas y después sube a Difícil: ahí Hops calcula unas once jugadas por adelantado. Cuando domines lo básico, el puzle diario te propone cada día un final de partida nuevo que ganar.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor primera jugada en el Mancala?",
      "Juega tu tercer hoyo por la izquierda. Con 4 piedras y 4 pasos hasta tu almacén, su última piedra cae en el almacén y repites turno. Una continuación habitual es el hoyo que está junto a tu almacén.",
    ],
    [
      "¿Hay algún truco para ganar siempre al Mancala?",
      "Ningún truco gana todas las partidas, pero salir primero ayuda: los análisis por ordenador muestran que el primer jugador del Mancala estándar de 6 hoyos y 4 piedras puede forzar la victoria con juego perfecto. En la práctica, encadenar turnos extra y evitar capturas basta para ganar la mayoría de las partidas contra jugadores ocasionales.",
    ],
    [
      "¿Conviene acumular piedras en el Mancala?",
      "Al final de la partida, sí. Las piedras que quedan en tu lado cuando una fila se vacía van a tu almacén, así que un montón grande puede valer mucho. Eso sí, mantenlo lejos de los hoyos vacíos de tu rival, o acabará en su almacén.",
    ],
    [
      "¿Cuántas piedras hacen falta para ganar al Mancala?",
      "25. Hay 48 piedras en total, así que 25 o más en tu almacén son más de las que tu rival puede alcanzar.",
    ],
    [
      "¿Cómo evitar que el rival te capture piedras?",
      "Mueve el montón al que apunta, o deja una piedra en el hoyo vacío donde caería su última piedra. Un hoyo vacío deja de ser una amenaza en cuanto tiene una piedra dentro.",
    ],
  ],
  related: [
    "how-to-play-mancala",
    "how-to-win-at-reversi",
    "how-to-win-checkers",
    "dominoes-strategy",
  ],
};

export default article;
