import type { TranslatedArticle } from "../types";

/** A wall with one open column: the classic chance to get the pearl above the bricks. */
const gap = [
  "............",
  "aaaaaaaaa.aa",
  "bbbbbbbbb.bb",
  "ccccccccc.cc",
  "ddddddddd.dd",
  "eeeeeeeee.ee",
];

const article: TranslatedArticle = {
  source: "brick-breaker-tips",
  slug: "trucos-brick-breaker",
  game: "brickbreaker",
  title: "Trucos de Brick Breaker: cómo apuntar y superar niveles rápido",
  seoTitle: "Trucos de Brick Breaker: apunta y supera niveles | GameLake",
  description:
    "Trucos de Brick Breaker: apunta con los extremos de la pala, abre un túnel sobre los ladrillos, haz combos, usa bien los potenciadores y acaba rápido.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jugar bien a Brick Breaker, **apunta con la pala**: el centro manda la bola recta hacia arriba y los extremos la sacan muy inclinada. Úsalo para **abrir un hueco y meter la bola por encima de los ladrillos**, donde rompe muchos ella sola. No apartes la vista de la bola por mirar los potenciadores, y guarda los tiros inclinados desde los extremos para los últimos ladrillos.",
  sections: [
    {
      heading: "1. Apunta con la pala, no con la suerte",
      blocks: [
        {
          type: "p",
          text: "En todos los juegos de romper ladrillos puedes dirigir la bola con la pala. En GameLake, el punto donde cae la perla en el tronco decide su nueva dirección: el centro la manda casi recta hacia arriba, a mitad de camino sale un poco inclinada y en el mismo extremo sale con el ángulo más inclinado, unos 62 grados respecto a la vertical.",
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
          alt: "La pala de tronco con cinco flechas que salen de ella: recta hacia arriba desde el centro, un poco inclinadas desde la mitad de cada lado y muy inclinadas desde cada extremo.",
          caption:
            "El centro del tronco manda la perla recta hacia arriba; los extremos la mandan hacia los lados.",
        },
        {
          type: "p",
          text: "Así que, si quieres que la bola vaya a la izquierda, atrápala con la parte **izquierda** de la pala; para que vaya a la derecha, con la parte **derecha**. Muévete un momento antes y deja que la bola caiga donde quieres, en lugar de perseguirla en el último segundo, que casi siempre acaba en un golpe con el centro.",
        },
        {
          type: "tip",
          text: "¿Cuesta imaginarlo? Activa **Enséñame** y Hops te lo dibuja todo: dónde caerá la perla, un tronco transparente que muestra dónde atraparla y la línea que seguirá hasta el ladrillo que él ha elegido. Las partidas con ayuda son de práctica y no cuentan para la clasificación.",
        },
      ],
    },
    {
      heading: "2. Abre un túnel y mete la bola por encima de los ladrillos",
      blocks: [
        {
          type: "p",
          text: "Lo mejor que puede pasar en un nivel de romper ladrillos es que la bola se cuele **detrás** del muro. Ahí arriba rebota entre el techo y la parte trasera de los ladrillos, rompiendo uno tras otro sin volver hacia ti. También es la forma de hacer los combos más grandes.",
        },
        {
          type: "p",
          text: "Para conseguirlo, elige una columna (normalmente cerca de una pared lateral, donde es fácil apuntar) y sigue golpeándola hasta abrirla de arriba abajo. Después manda la bola por ese túnel con un tiro inclinado desde el extremo de la pala.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: gap,
            paddle: 200,
            shot: { u: 0.4, seconds: 4 },
            maxWidth: 340,
          },
          alt: "Cinco filas de conchas con una columna abierta cerca del lado derecho. Una línea de puntos sube desde el tronco, rebota en la pared derecha, pasa por la columna abierta y luego zigzaguea por arriba, con muchas conchas de la fila superior difuminadas donde las rompió.",
          caption:
            "Trazado con la física del propio juego: un tiro por la columna abierta y la perla va rompiendo la parte trasera del muro (las conchas difuminadas están rotas).",
        },
      ],
    },
    {
      heading: "3. Haz combos para sumar muchos puntos",
      blocks: [
        {
          type: "p",
          text: "Los puntos se multiplican mientras la bola sigue rompiendo ladrillos sin tocar tu pala. En GameLake cada ladrillo suma uno al combo: del 4.º al 6.º ladrillo puntúan ×2, del 7.º al 9.º ×3, y a partir del 13.º cada ladrillo puntúa ×5. Un tiro por un túnel como el de arriba vale muchísimo más que los mismos ladrillos rotos de uno en uno.",
        },
        {
          type: "ul",
          items: [
            "Rompe los **ladrillos duros** (piedras y hielo) durante un combo cuando puedas: un bloque de hielo vale 40 puntos, así que con ×5 son 200.",
            "**Tres perlas** es una máquina de combos. Varias perlas rompen ladrillos mientras el combo sube, y el combo solo vuelve a cero cuando una de ellas toca el tronco.",
            "Los disparos de la **Tortuga láser** también cuentan: cada ladrillo que rompe suma al combo.",
          ],
        },
      ],
    },
    {
      heading: "4. Usa los potenciadores, pero no los persigas",
      blocks: [
        {
          type: "p",
          text: "Perder una vida cuesta más de lo que te da cualquier potenciador, y además al perder una vida se apagan todos los potenciadores que tengas. Así que la regla es sencilla: **la bola es lo primero**. Ve a por una burbuja que cae solo cuando la bola esté arriba y alejándose de ti.",
        },
        {
          type: "table",
          head: ["Potenciador", "Mejor uso"],
          rows: [
            [
              "Tronco largo",
              "Relájate y prueba tiros inclinados desde los extremos; un tronco más ancho perdona las atrapadas tardías.",
            ],
            [
              "Tres perlas",
              "Apunta las perlas extra a un túnel o a los ladrillos duros; no intentes salvar las tres.",
            ],
            [
              "Perla lenta",
              "Perfecta para los últimos ladrillos, cuando necesitas atrapadas cuidadosas y precisas.",
            ],
            [
              "Tronco pegajoso",
              "Atrapa la perla, desliza el tronco adonde quieras y levanta el dedo para mandarla justo adonde apuntas.",
            ],
            [
              "Tortuga láser",
              "Pon el tronco debajo de una columna de piedras o de hielo y deja que los disparos la vayan deshaciendo.",
            ],
          ],
        },
        {
          type: "p",
          text: "Las conchas doradas siempre sueltan un potenciador, así que rómpelas pronto: cuanto antes llegue el poder, más parte del nivel te ayudará.",
        },
      ],
    },
    {
      heading: "5. Acaba rápido con los últimos ladrillos",
      blocks: [
        {
          type: "p",
          text: "Los dos o tres últimos ladrillos son los que más tiempo se llevan en un nivel. Dos costumbres ayudan:",
        },
        {
          type: "ol",
          items: [
            "**Mira dónde está el ladrillo y luego apunta.** A un ladrillo junto a una pared lateral se le da mejor con un tiro inclinado desde el extremo contrario de la pala, rebotando en la pared por el camino.",
            "**Cambia el ángulo si sigues fallando.** Si la bola sube y baja siempre por el mismo camino, atrápala con otra parte de la pala. (Si una bola da vueltas por el mismo bucle durante un rato sin romper nada, el juego también la inclina un poco para que no pueda repetirlo para siempre.)",
          ],
        },
      ],
    },
    {
      heading: "6. Mantén la calma cuando todo se acelera",
      blocks: [
        {
          type: "p",
          text: "La bola va un poco más rápido con cada ladrillo que rompes, así que cada nivel termina más rápido de lo que empezó, y Difícil empieza más rápido y con un tronco más corto. Deja la pala cerca del centro mientras la bola está arriba, para no estar nunca a más de media pantalla de donde va a caer. En el móvil, arrastra con el pulgar en la parte baja de la pantalla: el tronco sigue el movimiento de tu dedo, así que puedes mantener toda la mano fuera del camino.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se apunta en Brick Breaker?",
      "Con la pala. El punto donde cae la bola fija el ángulo: el centro la manda casi recta hacia arriba y los extremos la sacan inclinada hasta unos 62 grados. Atrápala con la parte izquierda para mandarla a la izquierda y con la derecha para mandarla a la derecha.",
    ],
    [
      "¿Cuál es la mejor estrategia en Brick Breaker?",
      "Abre una columna cerca de una pared lateral y manda la bola por ella. Cuando la bola está por encima de los ladrillos, rompe muchos ella sola y hace un gran combo, mientras tú solo esperas a que vuelva.",
    ],
    [
      "¿Cómo se consigue una puntuación alta?",
      "Con combos largos. Los puntos se multiplican mientras la bola sigue rompiendo ladrillos sin tocar la pala, hasta ×5 en GameLake, así que los tiros por un túnel y las varias perlas a la vez suman mucho más que los golpes sueltos. Terminar una partida con vidas de sobra también da un bonus.",
    ],
    [
      "¿Cómo evito que la bola vaya y venga siempre por el mismo camino?",
      "Atrápala con otra parte de la pala para cambiar su ángulo. Además, GameLake nunca deja que la bola vaya en horizontal, y la inclina un poco si da vueltas un rato sin romper nada.",
    ],
    [
      "¿Hay que atrapar siempre los potenciadores?",
      "No. Solo cuando la bola esté arriba y a salvo. Perder un potenciador no cuesta nada, pero perder la bola te cuesta una vida y apaga todos los potenciadores que tengas.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-history",
    "bubble-shooter-tips",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
