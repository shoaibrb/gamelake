import type { TranslatedArticle } from "../types";

/** An example level from later on: colour bricks, steel, crystal, coin bricks, TNT, two baskets and a moving brick. */
const level = [
  "............",
  "SSIaaaaaaISS",
  "abbGbbbbGbba",
  "accCccccCcca",
  "dddddTTddddd",
  "#eeeeeeeeee#",
  "............",
  "...3.....3..",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "como-jugar-brick-breaker",
  game: "brickbreaker",
  title: "Cómo jugar a Brick Breaker: reglas, ladrillos y potenciadores",
  seoTitle: "Cómo jugar a Brick Breaker: reglas y poderes | GameLake",
  description:
    "Cómo jugar a Brick Breaker: mueve la pala, rebota la bola y rompe los ladrillos. Reglas, ladrillos, potenciadores, combos, objetivos, estrellas y nivel diario.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "En Brick Breaker mueves una pala por la parte de abajo de la pantalla y haces rebotar una bola contra un muro de ladrillos. Cada ladrillo que toca la bola se agrieta o se rompe; cumple el objetivo del nivel (casi siempre, limpiar el tablero) para superarlo. Si la bola cae por abajo pierdes una vida, así que todo el juego consiste en **mantener la bola en juego** mientras **la diriges a los ladrillos que quedan**.",
  sections: [
    {
      heading: "El objetivo de Brick Breaker",
      blocks: [
        {
          type: "p",
          text: "Un nivel de Brick Breaker (o rompe ladrillos, como también se le llama) es un muro de ladrillos en la parte de arriba de la pantalla, una pala abajo y una bola entre los dos. La bola se mueve sola y rebota en las paredes, el techo, los ladrillos y tu pala. Tu trabajo principal es mover la pala para que la bola nunca caiga por debajo.",
        },
        {
          type: "p",
          text: "En GameLake el juego tiene un aire tranquilo de **cafetería de esquina**: una pared crema con azulejos, un mostrador de madera, una **bola color crema**, una **bandeja de madera** como pala y **ladrillos en tonos pastel**, cada color con su propia figurita. Cada nivel tiene un objetivo: **limpiar el tablero**, **liberar a los gatitos**, **recoger las monedas**, **vencer al jefe** o **llegar a una puntuación**. Si lo cumples, ganas de 1 a 3 estrellas y abres el nivel siguiente.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Un tablero de Brick Breaker: ladrillos de acero en las esquinas de arriba con dos ladrillos de cristal, filas de ladrillos de color con dos ladrillos dorados de moneda, dos cestas con un gatito dormido dentro, dos ladrillos rojos de TNT en el centro, dos muros oscuros irrompibles en los extremos de una fila y, más abajo, dos ladrillos móviles con flechas a cada lado, además de la bola y la pala.",
          caption:
            "Un nivel de ejemplo más avanzado: acero, cristal, ladrillos de moneda, cestas, TNT, muros y dos ladrillos móviles.",
        },
      ],
    },
    {
      heading: "Cómo se juega, paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "**Mueve la pala.** Arrastra en cualquier parte para deslizarla. En el móvil también hay una franja bajo el tablero para mover el pulgar, así nunca tapas la bola. En el ordenador, mueve el ratón (la pala lo sigue directamente) o usa las flechas o A y D.",
            "**Lanza la bola.** La bola empieza apoyada en la pala. Toca, haz clic o pulsa Espacio para lanzarla.",
            "**Mantenla rebotando.** Pon la pala debajo de la bola cada vez que baje. El punto de la pala donde cae decide adónde va después (mira más abajo).",
            "**Cumple el objetivo.** Limpia el tablero, libera a los gatitos, recoge las monedas, vence al jefe o llega a la puntuación, lo que pida el nivel. Entonces se abre el siguiente.",
            "**No te quedes sin vidas.** Una bola que cae por abajo te cuesta una vida. Cada nivel te da 5 vidas en Fácil y 3 en Medio y Difícil. Pulsa P o Esc para pausar y usa la pantalla completa para tener un tablero más grande.",
          ],
        },
      ],
    },
    {
      heading: "Cómo apunta la pala",
      blocks: [
        {
          type: "p",
          text: "La bola no rebota en la pala como en un espejo. El punto donde cae fija su nueva dirección: el **centro** la manda casi recta hacia arriba y, cuanto más cerca de un **extremo**, más se inclina hacia ese lado. Es la regla más importante del juego, porque es la forma de apuntar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "La pala con cinco flechas que salen de ella: recta hacia arriba desde el centro, un poco inclinadas desde la mitad de cada lado y muy inclinadas desde cada extremo.",
          caption:
            "El punto de la pala donde cae la bola fija su ángulo: recta hacia arriba desde el centro y más inclinada hacia los lados cerca de cada extremo.",
        },
        {
          type: "tip",
          text: "¿Quieres apuntar sin prisas? Atrapa una cápsula de **Pala pegajosa**: la bola se queda pegada al caer, te mueves al punto que quieras y tocas para lanzarla.",
        },
      ],
    },
    {
      heading: "Tipos de ladrillo",
      blocks: [
        {
          type: "table",
          head: ["Ladrillo", "Golpes para romperlo", "Lo que debes saber"],
          rows: [
            ["Ladrillo de color", "1", "El ladrillo de siempre."],
            ["Ladrillo de acero", "2", "Se agrieta tras el primer golpe."],
            ["Ladrillo de cristal", "3", "El más duro de los que se pueden romper."],
            ["Ladrillo de moneda (dorado)", "1", "Siempre suelta una cápsula."],
            [
              "TNT",
              "1",
              "Hace estallar los ladrillos de alrededor. Si hay más TNT en la explosión, también estalla, en cadena.",
            ],
            [
              "Cesta",
              "2",
              "Al romperla liberas a un gatito. Algunos niveles te piden liberarlos todos.",
            ],
            ["Ladrillo móvil", "Depende", "Se desliza de lado a lado, así que calcula bien el tiro."],
            ["Muro", "No se rompe nunca", "Apunta a su alrededor."],
          ],
          caption:
            "Los ladrillos duros muestran grietas con cada golpe, así que ves cuánto les falta para romperse.",
        },
        {
          type: "p",
          text: "No hace falta romper los muros. Están ahí para estorbar: la bola rebota en ellos, así que protegen huecos y cambian los ángulos que tienes que usar. Cada 10 niveles llega un **jefe**: un gran bicho de ladrillos que aguanta muchos golpes, se desliza por arriba y te suelta cápsulas malas.",
        },
      ],
    },
    {
      heading: "Potenciadores",
      blocks: [
        {
          type: "p",
          text: "Algunos ladrillos sueltan una cápsula al romperse, y todos los ladrillos de moneda lo hacen. Atrapa la cápsula con la pala para conseguir su poder; si se te escapa, cae por abajo. Casi todas te ayudan, pero dos son malas: esquívalas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 80,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
              { kind: "fire", x: 36, y: 58 },
              { kind: "shield", x: 78, y: 58 },
              { kind: "magnet", x: 120, y: 58 },
              { kind: "shrink", x: 162, y: 58 },
              { kind: "fast", x: 204, y: 58 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "Las diez cápsulas de potenciador en dos filas, cada una con su color y su símbolo; las dos últimas de la fila de abajo son de color rojo oscuro.",
          caption:
            "De izquierda a derecha, fila de arriba: Pala ancha, Tres bolas, Bola lenta, Pala pegajosa y Láser; fila de abajo: Bola de fuego, Escudo, Imán, y las dos que hay que esquivar, Encoger y Bola rápida.",
        },
        {
          type: "table",
          head: ["Cápsula", "Qué hace"],
          rows: [
            ["Pala ancha", "Hace la pala más ancha."],
            ["Tres bolas", "Te da tres bolas a la vez."],
            ["Bola lenta", "Frena la bola."],
            [
              "Pala pegajosa",
              "La bola se queda pegada a la pala al caer, así que puedes moverte y apuntar antes de lanzarla.",
            ],
            ["Láser", "La pala dispara láseres a los ladrillos de encima."],
            ["Bola de fuego", "La bola atraviesa los ladrillos en lugar de rebotar."],
            ["Escudo", "Una línea bajo la pala que salva una bola."],
            ["Imán", "Atrae hacia la pala las cápsulas que caen."],
            ["Encoger (mala)", "Hace la pala más pequeña. Esquívala."],
            ["Bola rápida (mala)", "Acelera la bola. Esquívala."],
          ],
        },
      ],
    },
    {
      heading: "Puntos y combos",
      blocks: [
        {
          type: "p",
          text: "Cada ladrillo da puntos al romperse. Si rompes varios seguidos sin que la bola toque la pala, haces un **combo**: desde el 4.º ladrillo puntúan **×2**, desde el 7.º **×3**, y sigue subiendo hasta **×5**. En cuanto la bola toca la pala, el combo vuelve a empezar.",
        },
        {
          type: "p",
          text: "Tu puntuación decide tus **estrellas**, de 1 a 3. Los combos largos y las vidas que te quedan al final la suben, así que un nivel limpio con buenos combos es la forma de conseguir tres estrellas.",
        },
      ],
    },
    {
      heading: "Fácil, Medio, Difícil, Diario y Carrera",
      blocks: [
        {
          type: "ul",
          items: [
            "**Fácil, Medio y Difícil**: cada uno tiene niveles sin fin. Los 5 primeros están hechos a mano; después se crean niveles nuevos, y el nivel 25 es el mismo para todos. Los niveles se ponen más difíciles a medida que avanzas: más filas, ladrillos más duros y una bola un poco más rápida.",
            "**Vidas**: 5 por nivel en Fácil, 3 en Medio y Difícil.",
            "**Mapa de niveles**: repite cualquier nivel al que hayas llegado para sacar más estrellas.",
            "**Diario**: un nivel nuevo cada día, igual para todos.",
            "**Carrera**: juega contra un amigo (o contra alguien desconocido con Partida rápida) en los mismos niveles con los mismos potenciadores. Gana la mejor puntuación cuando se acaba el tiempo.",
          ],
        },
        {
          type: "tip",
          text: "¿Eres nuevo? Pulsa **Enséñame**. Hops te muestra dónde caerá la bola, dónde poner la pala para atraparla y qué ladrillo va a golpear después.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es el objetivo de Brick Breaker?",
      "Hacer rebotar la bola en tu pala para romper ladrillos sin dejar que caiga por abajo. Cada nivel tiene un objetivo: limpiar el tablero, liberar a los gatitos, recoger las monedas, vencer al jefe o llegar a una puntuación.",
    ],
    [
      "¿Cómo se mueve la pala en el móvil?",
      "Arrastra en cualquier parte del juego o desliza el pulgar por la franja que hay bajo el tablero. Así el pulgar nunca tapa la bola. Toca para lanzar.",
    ],
    [
      "¿Tengo que romper los muros?",
      "No. Los muros no se pueden romper y no cuentan. Apunta a su alrededor o usa los huecos entre ellos para meter la bola por encima de los demás ladrillos.",
    ],
    [
      "¿Qué pasa si se me escapa un potenciador?",
      "Cae por abajo y desaparece. Los potenciadores son un extra, así que normalmente es mejor dejar escapar uno que perder la bola por perseguirlo. Y Encoger y Bola rápida, mejor dejarlas pasar a propósito.",
    ],
    [
      "¿Cuántos niveles hay?",
      "No se acaban. Fácil, Medio y Difícil empiezan con 5 niveles hechos a mano y luego siguen llegando niveles nuevos, cada vez más difíciles. Cada 10 niveles hay un jefe, y cada día hay un nivel Diario nuevo.",
    ],
    [
      "¿Cómo consigo 3 estrellas?",
      "Sumando más puntos. Los combos largos y las vidas que te quedan al final suben la puntuación, así que mete la bola por encima de los ladrillos, atrapa las cápsulas buenas y no la dejes caer. Puedes repetir cualquier nivel desde el mapa de niveles.",
    ],
  ],
  related: [
    "brick-breaker-tips",
    "brick-breaker-history",
    "how-to-play-bubble-shooter",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
