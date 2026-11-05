import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hearts",
  slug: "como-jugar-corazones",
  game: "hearts",
  title: "Cómo jugar a Corazones: reglas, pase de cartas y puntos",
  seoTitle: "Cómo jugar a Corazones: reglas y puntos | GameLake",
  description:
    "Aprende a jugar a Corazones: el reparto, pasar tres cartas, seguir el palo, romper corazones, la reina de picas, tirar la luna y los puntos.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Corazones es un juego de bazas para cuatro jugadores en el que intentas llevarte **los menos puntos posible**. Cada corazón que ganas vale 1 punto y **la reina de picas vale 13**. Todos pasan tres cartas, sale el 2 de tréboles y hay que seguir el palo cuando se puede. Cuando alguien llega a **100 puntos**, gana el jugador con la puntuación más baja.",
  sections: [
    {
      heading: "Qué necesitas y el objetivo del juego",
      blocks: [
        {
          type: "p",
          text: "Corazones se juega con una baraja francesa de 52 cartas y cuatro jugadores, cada uno por su cuenta. El as es la carta más alta, así que las cartas van del 2 (la más baja) al 10, J, Q, K y as. No hay triunfo: una baza siempre la gana la carta más alta del palo que salió.",
        },
        {
          type: "p",
          text: "A diferencia de la mayoría de juegos de cartas, no quieres ganar bazas. Quieres evitar las que llevan cartas de castigo: los 13 corazones y la reina de picas. Los puntos son malos y gana el total más bajo. Puedes probar todas estas reglas en el [juego de Corazones de GameLake](/es/juegos/juego-corazones/), donde juegas contra Hops la tortuga y sus amigos de la charca, Pip y Shelly.",
        },
      ],
    },
    {
      heading: "El reparto",
      blocks: [
        {
          type: "p",
          text: "Baraja y reparte toda la baraja de una en una, para que cada jugador tenga 13 cartas. Coge tu mano y ordénala por palos; el resto de la mano será mucho más fácil. En el juego online las cartas se ordenan solas: tréboles, diamantes, picas y corazones de izquierda a derecha, de menor a mayor.",
        },
      ],
    },
    {
      heading: "Pasar tres cartas",
      blocks: [
        {
          type: "p",
          text: "Antes de jugar ninguna carta, todos eligen **tres cartas para pasar** a otro jugador. Todos eligen primero y pasan a la vez, así que no puedes usar las cartas que vas a recibir para decidir qué das. La dirección cambia en cada mano:",
        },
        {
          type: "ol",
          items: [
            "Mano 1: pasas al jugador de tu **izquierda**.",
            "Mano 2: pasas al jugador de tu **derecha**.",
            "Mano 3: pasas al jugador de **enfrente**.",
            "Mano 4: **no se pasa** (mano sin pase). Luego el ciclo vuelve a empezar.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            hand: ["2c", "5c", "9c", "3d", "8d", "Kd", "4s", "Js", "Qs", "As", "3h", "10h", "Ah"],
            ring: ["Qs", "As", "Ah"],
            pass: "left",
          },
          alt: "Tus 13 cartas abajo de una mesa verde redonda. La reina de picas, el as de picas y el as de corazones tienen un aro lima, y una flecha va de tu mano a Hops, a la izquierda.",
          caption: "Pase a la izquierda: la reina de picas, que solo tiene dos picas pequeñas para esconderse; el as de picas, que podría cazarla; y el as de corazones.",
        },
        {
          type: "p",
          text: "La mayoría de jugadores pasa sus cartas más peligrosas: la reina de picas, el as y el rey de picas y los corazones altos. También es buena idea pasar todas las cartas de un palo corto, porque un palo que no tienes te permite descartar cartas malas después. Hay mucho más sobre esto en nuestra [guía de estrategia de Corazones](/es/guias/estrategia-corazones/).",
        },
      ],
    },
    {
      heading: "Jugar las bazas",
      blocks: [
        {
          type: "p",
          text: "Quien tiene el **2 de tréboles** sale con él en la primera baza. Se juega hacia la izquierda (en el sentido de las agujas del reloj) y cada jugador pone una carta. Con las cuatro cartas en la mesa, la baza está completa y quien la ganó sale en la siguiente. Una mano tiene 13 bazas.",
        },
        {
          type: "ul",
          items: [
            "**Sigue el palo.** Si tienes una carta del palo que salió, debes jugar una. Puedes elegir cuál.",
            "**¿No puedes seguir? Juega lo que quieras.** Sin cartas del palo que salió, puedes jugar cualquier carta. Es entonces cuando la reina de picas y los corazones acaban en las bazas de los demás.",
            "**Gana la carta más alta del palo que salió.** Las cartas de otros palos nunca ganan, por altas que sean.",
            "**Nada de puntos en la primera baza.** En la primera baza de tréboles no puedes echar un corazón ni la reina de picas, salvo que no tengas otra cosa.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", trick: ["Jd", "3h", "9d", "Qd"], lead: 2, winner: 3, ring: ["Qd"], warn: ["3h"] },
          alt: "Una baza en la mesa verde. Pip, arriba, salió con el 9 de diamantes; Shelly, a la derecha, jugó la reina de diamantes (aro lima); tú jugaste la J de diamantes; y Hops, a la izquierda, sin diamantes, echó el 3 de corazones (aro naranja). Una flecha señala a Shelly.",
          caption: "Pip sale a diamantes. A Hops no le quedan y echa un corazón. La reina de Shelly es el diamante más alto, así que se lleva la baza y su punto.",
        },
      ],
    },
    {
      heading: "Romper corazones",
      blocks: [
        {
          type: "p",
          text: "No puedes **salir** con un corazón hasta que los corazones estén rotos, es decir, hasta que alguien que no podía seguir el palo haya jugado un corazón en una baza anterior (como el 3 de corazones de Hops de arriba). A partir de ahí, cualquiera puede salir a corazones. La única excepción: si en tu mano solo quedan corazones, puedes salir con uno igualmente.",
        },
        {
          type: "p",
          text: "En la versión de GameLake, como en la mayoría de reglas americanas, la reina de picas no rompe los corazones; solo lo hace un corazón. El juego simplemente no te deja salir a corazones demasiado pronto, y Hops te dice por qué si lo intentas.",
        },
      ],
    },
    {
      heading: "La puntuación de cada mano",
      blocks: [
        {
          type: "p",
          text: "Cuando se han jugado las 13 bazas, cada uno cuenta las cartas de castigo de las bazas que ganó. Las demás cartas no valen nada.",
        },
        {
          type: "table",
          head: ["Carta", "Puntos"],
          rows: [
            ["Cada corazón (2♥ a A♥)", "1 punto, 13 en total"],
            ["Reina de picas (Q♠)", "13 puntos"],
            ["Cualquier otra carta", "0"],
            ["Total en cada mano", "26 puntos"],
          ],
          caption: "En cada mano siempre hay 26 puntos para repartir.",
        },
        {
          type: "h3",
          text: "Tirar la luna",
        },
        {
          type: "p",
          text: "Si un jugador se lleva **los 26 puntos**, todos los corazones y la reina, ha **tirado la luna**: suma 0 en esa mano y cada uno de los otros tres suma 26. Es una apuesta muy arriesgada, porque llevarse 25 de los 26 puntos es un desastre. Nuestra guía para [tirar la luna en Corazones](/es/guias/tirar-la-luna-corazones/) explica cuándo intentarlo y cómo frenarlo.",
        },
      ],
    },
    {
      heading: "Cómo se gana la partida",
      blocks: [
        {
          type: "p",
          text: "Suma los puntos de cada mano a un total. La partida termina al final de la mano en la que alguien llega a **100 puntos** o los pasa. Gana el jugador con el total **más bajo**. Si dos jugadores empatan con la puntuación más baja, GameLake juega una mano más para desempatar.",
        },
        {
          type: "tip",
          text: "Una partida suele durar de seis a diez manos. Vigila las puntuaciones: cuando alguien está cerca de 100, el que va primero suele querer que se acabe, y los demás pueden necesitar cargarle puntos al que va por delante.",
        },
      ],
    },
    {
      heading: "Las reglas de Corazones de un vistazo",
      blocks: [
        {
          type: "table",
          head: ["Regla", "Cómo funciona"],
          rows: [
            ["Jugadores y cartas", "4 jugadores, 13 cartas cada uno, el as es la más alta, sin triunfo"],
            ["Pase", "3 cartas: izquierda, derecha, enfrente y luego sin pase"],
            ["Primera salida", "El 2 de tréboles"],
            ["Seguir el palo", "Obligatorio si puedes; si no, juega cualquier carta"],
            ["Primera baza", "Ni corazones ni reina de picas (salvo que no tengas otra cosa)"],
            ["Salir a corazones", "Solo después de que se haya jugado un corazón"],
            ["Puntos", "1 por corazón, 13 por la reina de picas"],
            ["Tirar la luna", "Llévate los 26: tú sumas 0 y los demás 26"],
            ["Final de la partida", "Alguien llega a 100; gana la puntuación más baja"],
          ],
        },
      ],
    },
    {
      heading: "Jugar a Corazones en GameLake",
      blocks: [
        {
          type: "p",
          text: "Elige **Fácil**, **Medio** o **Difícil** según lo bien que quieras que jueguen Hops, Pip y Shelly. En Fácil suelen despistarse; en Difícil cuentan cada carta jugada, hacen salir la reina de picas, te cortan la luna y a veces intentan tirarla ellos.",
        },
        {
          type: "ul",
          items: [
            "**Enséñame**: Hops marca las tres cartas que pasaría, o la carta que jugaría, y te explica por qué en una frase corta. Las partidas con ayuda son de práctica y no cuentan como victorias.",
            "**Diario**: todo el mundo recibe el mismo reparto y los mismos pases cada día. Juega una mano e intenta superar el par, los puntos que se lleva Hops jugando en tu sitio.",
            "**En línea**: juega con un amigo o en una mesa de hasta cuatro personas. Hops y sus amigos ocupan los sitios libres, y la mesa comprueba cada carta, así que nadie puede hacer trampa.",
            "**Aspecto clásico**: un tapete verde, cartas blancas y una ventana de puntos gris, como el Corazones que venía con los ordenadores de antes.",
          ],
        },
        {
          type: "p",
          text: "En el móvil, tus 13 cartas se colocan en dos filas solapadas para que todas sigan siendo lo bastante grandes para leerlas y tocarlas. Las cartas que no puedes jugar aparecen atenuadas, así siempre ves tus opciones.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas cartas se pasan en Corazones?",
      "Tres. Pasas a la izquierda en la primera mano, a la derecha en la segunda, enfrente en la tercera y te quedas tus cartas en la cuarta; luego se repite.",
    ],
    [
      "¿Quién sale primero en Corazones?",
      "El jugador que tiene el 2 de tréboles. Debe salir con él para empezar la primera baza de cada mano.",
    ],
    [
      "¿Se puede jugar un corazón en la primera baza?",
      "No. Los corazones y la reina de picas no se pueden jugar en la primera baza, salvo que un jugador no tenga tréboles y solo tenga cartas de castigo.",
    ],
    [
      "¿Cuántos puntos vale la reina de picas en Corazones?",
      "13 puntos, lo mismo que los trece corazones juntos. En cada mano hay 26 puntos.",
    ],
    [
      "¿Interesa tener muchos o pocos puntos en Corazones?",
      "Pocos. Los puntos son castigos, y gana quien tenga menos cuando alguien llega a 100.",
    ],
    [
      "¿Qué pasa si te llevas todos los corazones?",
      "Si te llevas los 13 corazones y la reina de picas, tiras la luna: sumas 0 en esa mano y cada uno de los demás suma 26.",
    ],
  ],
  related: ["hearts-strategy", "shooting-the-moon-hearts", "how-to-play-solitaire", "how-to-play-freecell"],
};

export default article;
