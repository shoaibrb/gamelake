import type { TranslatedArticle } from "../types";

const fleet = [
  { r: 1, c: 1, len: 5 },
  { r: 3, c: 8, len: 4, vertical: true },
  { r: 4, c: 1, len: 3 },
  { r: 6, c: 4, len: 3, vertical: true },
  { r: 9, c: 7, len: 2 },
];

const article: TranslatedArticle = {
  source: "how-to-play-sea-battle",
  slug: "como-jugar-hundir-la-flota",
  game: "battleship",
  title: "Cómo jugar a Hundir la flota (batalla naval): reglas y colocación",
  seoTitle: "Cómo jugar a Hundir la flota: reglas | GameLake",
  description:
    "Reglas de Hundir la flota (batalla naval): la cuadrícula de 10×10, los cinco barcos, cómo colocarlos y disparar, tocado, agua, hundido y cómo ganar.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En Hundir la flota (o batalla naval), dos jugadores esconden cada uno una flota de barcos en una **cuadrícula de 10×10** y luego dicen por turnos casillas para disparar a la cuadrícula del otro. El que defiende responde **tocado** o **agua**, y un barco queda **hundido** cuando todas sus casillas han sido tocadas. Gana el primero que hunde toda la flota rival.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [
        {
          type: "p",
          text: "Hundir la flota es un juego de adivinar para dos jugadores que se juega con papel y lápiz desde hace generaciones. Cada jugador necesita dos cuadrículas de 10×10: una para sus propios barcos y otra para apuntar los disparos que hace al rival. Las columnas suelen ir con letras **de la A a la J** y las filas con números **del 1 al 10**, así que cada casilla tiene un nombre como B2 o I7.",
        },
        {
          type: "p",
          text: "Jugando online, las cuentas se llevan solas. En GameLake juegas contra **Hops, la tortuga**: tus aguas se ven con tus barcos, las aguas de Hops están ocultas, y cada tocado y cada agua se marcan automáticamente.",
        },
      ],
    },
    {
      heading: "La flota",
      blocks: [
        {
          type: "table",
          head: ["Largo del barco", "Cuántos", "Casillas"],
          rows: [
            ["5 casillas", "1", "5"],
            ["4 casillas", "1", "4"],
            ["3 casillas", "2", "6"],
            ["2 casillas", "1", "2"],
            ["**Total**", "**5 barcos**", "**17**"],
          ],
          caption: "La flota de GameLake, igual para los dos bandos.",
        },
        {
          type: "p",
          text: "Es la flota más habitual, y significa que en 17 de las 100 casillas hay un barco escondido. Algunas versiones en papel usan más barcos y más pequeños; acuerden...",
        },
      ],
    },
    {
      heading: "Cómo colocar tus barcos",
      blocks: [
        {
          type: "ol",
          items: [
            "Coloca cada barco en **línea recta**, en horizontal o en vertical. Nada de barcos en diagonal.",
            "Todas las casillas de un barco tienen que estar **dentro de la cuadrícula**, y los barcos no pueden solaparse.",
            "En GameLake los barcos **nunca se tocan**, ni siquiera por las esquinas: siempre hay al menos una casilla de agua alrededor de cada barco. Muchos jugadores de papel usan la misma regla.",
            "Mantén tu colocación en secreto. En papel, siéntate de forma que tu rival no vea tu cuadrícula.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: Array(10).fill(".........."),
            boats: fleet,
          },
          alt: "Una cuadrícula de 10 por 10 con letras de la A a la J en horizontal y números del 1 al 10 en vertical. Un barco de 5 casillas va de B2 a F2. Uno de 4 casillas baja de I4 a I7. Uno de 3 casillas va de B5 a D5, otro baja de E7 a E9 y uno de 2 casillas va de H10 a I10. Ningún barco toca a otro.",
          caption:
            "Una flota válida: cinco barcos rectos, sin que ninguno toque a otro, ni siquiera en diagonal.",
        },
        {
          type: "p",
          text: "En GameLake no tienes que arrastrar los barcos uno a uno. Pulsa **Mezclar barcos** hasta que te guste la colocación y luego **Empezar batalla**. Cada mezcla cumple las reglas de arriba.",
        },
      ],
    },
    {
      heading: "Por turnos: cómo se dispara",
      blocks: [
        {
          type: "ol",
          items: [
            "En tu turno, **di una casilla** de la cuadrícula de tu rival (en GameLake, tócala).",
            "Tu rival responde **agua** si no hay nada o **tocado** si hay parte de un barco. Apunta el resultado: GameLake muestra un tocado con un marcador naranja y un agua con un aro blanco.",
            "Cuando todas las casillas de un barco han sido tocadas, el que defiende dice **hundido**. GameLake muestra el barco hundido en la cuadrícula.",
            "En GameLake, **un tocado o un hundido te dan otro disparo**. Después de un agua, le toca a Hops disparar a tus aguas.",
            "Disparas tú primero. Se sigue jugando hasta que se acaba una de las flotas.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: [
              "....o.....",
              ".......o..",
              "..o.......",
              "eeeee...t.",
              "exxxe...x.",
              "eeeee...x.",
              "......o.t.",
              ".o........",
              "......o...",
              ".........o",
            ],
            boats: [{ r: 4, c: 1, len: 3, sunk: true }],
          },
          alt: "Las aguas de Hops a mitad de partida. Un barco hundido de 3 casillas va de B5 a D5, y las casillas de su alrededor están tachadas como vacías. Hay dos tocados uno encima de otro en I5 e I6, con las casillas de encima y de debajo, I4 e I7, marcadas como los siguientes disparos. Aros blancos marcan los agua en otros sitios.",
          caption:
            "A mitad de partida: un barco hundido (las casillas tachadas a su alrededor tienen que ser agua) y dos tocados en una columna. Dispara después a I4 o I7.",
        },
      ],
    },
    {
      heading: "Llevar la cuenta en papel",
      blocks: [
        {
          type: "p",
          text: "Si juegas con papel y lápiz, apuntarlo todo bien evita discusiones. Marca tus disparos en tu segunda cuadrícula: una cruz para un tocado y un punto para un agua. Marca igual los disparos de tu rival en tu propia cuadrícula, para que los dos sepan siempre qué casillas se han dicho. Ten una lista de la flota y tacha cada barco cuando se hunda.",
        },
        {
          type: "p",
          text: "Di cada disparo en voz alta con su letra y su número (\"C7\") y responde con sinceridad y enseguida. El juego solo funciona si los dos jugadores se fían de las respuestas, y esa es una de las ventajas de jugar online contra Hops: el ordenador no puede hacer trampas.",
        },
      ],
    },
    {
      heading: "Cómo se gana",
      blocks: [
        {
          type: "p",
          text: "Hunde los cinco barcos de tu rival, las 17 casillas, antes de que él hunda los tuyos. En GameLake, la pantalla final muestra cuántos disparos has hecho y tu precisión, para que intentes ganar con menos disparos la próxima vez.",
        },
      ],
    },
    {
      heading: "Diferencias de reglas que te puedes encontrar",
      blocks: [
        {
          type: "p",
          text: "Hundir la flota se juega con papel y lápiz desde hace mucho, así que cada familia y cada país lo juega un poco a su manera. Estas son las diferencias habituales:",
        },
        {
          type: "table",
          head: ["Regla", "GameLake", "Alternativa habitual"],
          rows: [
            [
              "Después de un tocado",
              "Vuelves a disparar",
              "Un disparo por turno, toques o no (la regla habitual del juego de mesa en caja)",
            ],
            [
              "Barcos que se tocan",
              "No se permite, ni siquiera en diagonal",
              "Se permite, siempre que no se solapen",
            ],
            [
              "Decir qué barco se hundió",
              "El barco hundido se muestra en la cuadrícula",
              "El que defiende dice \"hundido\" y a menudo nombra el barco",
            ],
            [
              "Disparos por turno",
              "Uno cada vez",
              "Variante de salvas: un disparo por cada barco tuyo que siga a flote",
            ],
          ],
        },
        {
          type: "p",
          text: "La regla de que los barcos no se toquen convierte el juego en algo más parecido a un rompecabezas: en cuanto un barco se hunde, sabes que todas las casillas de su alrededor están vacías.",
        },
      ],
    },
    {
      heading: "Tres consejos para principiantes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Busca en forma de tablero de ajedrez.** El barco más pequeño mide dos casillas, así que siempre ocupa una casilla de cada color. Disparar solo a un color encuentra todos los barcos con la mitad de disparos.",
            "**Después de un tocado, prueba las cuatro casillas de alrededor.** Cuando tengas dos tocados en línea, sigue por esa línea hasta hundir el barco.",
            "**No dispares al agua que rodea a los barcos hundidos.** En GameLake los barcos nunca se tocan, así que esas casillas siempre están vacías.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            rows: [
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
            ],
            boats: fleet,
          },
          alt: "La misma flota con puntos en una casilla sí y otra no, como un tablero de ajedrez. Cada barco ocupa al menos un punto.",
          caption:
            "Puntos en la mitad de las casillas, y todos los barcos están sobre al menos uno de ellos.",
        },
        {
          type: "p",
          text: "Los tres niveles de Hops también juegan distinto. En **Fácil** dispara al azar, pero remata los barcos que toca; en **Medio** busca en forma de tablero de ajedrez; en **Difícil** calcula dónde es más probable que quepan tus barcos.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántos barcos hay en Hundir la flota?",
      "En GameLake, cinco: uno de 5 casillas, uno de 4, dos de 3 y uno de 2, 17 casillas en total. Las versiones en papel a veces usan otra flota.",
    ],
    [
      "¿Los barcos se pueden tocar en Hundir la flota?",
      "En GameLake no: cada barco tiene al menos una casilla de agua alrededor, diagonales incluidas. Algunas versiones en papel y de juego de mesa permiten que se toquen.",
    ],
    [
      "¿Se vuelve a disparar después de un tocado?",
      "En GameLake, sí: un tocado o un hundido te dejan disparar otra vez. En algunas versiones, incluidas las reglas habituales del juego en caja, cada jugador dispara una vez por turno pase lo que pase.",
    ],
    [
      "¿Hundir la flota es lo mismo que Battleship?",
      "Es el mismo juego naval clásico de adivinar que mucha gente conoce por el nombre de ese juego de mesa, o como batalla naval, aquí jugado en una carta náutica con barcos de madera. La cuadrícula, la flota y la idea son las mismas; cambian algunas reglas pequeñas.",
    ],
    [
      "¿Quién empieza en Hundir la flota?",
      "En GameLake siempre disparas tú primero. En papel, se suele echar a cara o cruz o empezar por turnos.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
