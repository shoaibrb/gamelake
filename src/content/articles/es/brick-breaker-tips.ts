import type { TranslatedArticle } from "../types";

/** Un muro con una columna abierta: la ocasión clásica de meter la bola por encima de los ladrillos. */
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
    "Trucos de Brick Breaker: apunta con los extremos de la pala, abre un túnel sobre los ladrillos, haz combos, usa bien la TNT y los potenciadores y vence a los jefes.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Para jugar bien a Brick Breaker, **apunta con la pala**: el centro manda la bola recta hacia arriba y los extremos la sacan muy inclinada. Úsalo para **abrir un hueco y meter la bola por encima de los ladrillos**, donde rompe muchos ella sola y suma un gran combo. No apartes la vista de la bola por mirar las cápsulas, esquiva las malas y guarda los tiros inclinados desde los extremos para los últimos ladrillos.",
  sections: [
    {
      heading: "1. Apunta con la pala, no con la suerte",
      blocks: [
        {
          type: "p",
          text: "Todos los juegos de romper ladrillos te dejan dirigir la bola con la pala. En GameLake, el punto donde la bola cae en la bandeja de madera decide su nueva dirección: el centro la manda casi recta hacia arriba, a mitad de camino sale un poco inclinada y en el mismo extremo sale con el ángulo más cerrado.",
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
          alt: "La pala con cinco flechas que salen de ella: recta hacia arriba desde el centro, un poco inclinadas desde la mitad y muy inclinadas desde cada extremo.",
          caption:
            "El centro de la pala manda la bola recta hacia arriba; los extremos la mandan hacia los lados.",
        },
        {
          type: "p",
          text: "Así que, si quieres que la bola vaya a la izquierda, atrápala con la parte **izquierda** de la pala; para mandarla a la derecha, con la parte **derecha**. Muévete un momento antes y deja que la bola caiga donde quieres, en lugar de perseguirla en el último segundo, que casi siempre acaba en un golpe con el centro. En el móvil, desliza el pulgar por la franja bajo el tablero para ver todo el campo.",
        },
        {
          type: "tip",
          text: "¿Te cuesta imaginarlo? Activa **Enséñame** y Hops te lo enseña: dónde caerá la bola, dónde poner la pala y qué ladrillo va a golpear.",
        },
      ],
    },
    {
      heading: "2. Abre un túnel y mete la bola por encima de los ladrillos",
      blocks: [
        {
          type: "p",
          text: "Lo mejor que te puede pasar en un nivel es que la bola se meta **detrás** del muro. Allí arriba rebota entre el techo y la parte trasera de los ladrillos, rompiendo uno tras otro sin volver hacia ti. Así es también como se hacen los combos más grandes.",
        },
        {
          type: "p",
          text: "Para llegar ahí, elige una columna (mejor cerca de una pared lateral, donde es fácil apuntar) y golpéala hasta abrirla del todo. Luego manda la bola por ese túnel con un tiro inclinado desde el extremo de la pala. Si el nivel tiene muros, busca los huecos entre ellos: son túneles ya hechos.",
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
          alt: "Cinco filas de ladrillos con una columna abierta cerca del lado derecho. Una línea de puntos sube desde la pala, rebota en la pared derecha, pasa por la columna abierta y zigzaguea por arriba, con muchos ladrillos de la fila de arriba difuminados donde los rompió.",
          caption:
            "Un tiro por la columna abierta y la bola va rompiendo la parte trasera del muro (los ladrillos difuminados están rotos).",
        },
      ],
    },
    {
      heading: "3. Haz combos para sumar muchos puntos",
      blocks: [
        {
          type: "p",
          text: "Los puntos se multiplican mientras la bola sigue rompiendo ladrillos sin tocar la pala: desde el 4.º ladrillo valen ×2, desde el 7.º ×3, y el multiplicador sigue subiendo hasta ×5. Un tiro por un túnel como el de arriba vale mucho más que los mismos ladrillos rotos uno a uno, y más puntos son más estrellas.",
        },
        {
          type: "ul",
          items: [
            "La **TNT** es un regalo para el combo: una explosión rompe los ladrillos de alrededor y, si hay más TNT cerca, estalla toda la cadena. Dale cuando esté junto a ladrillos duros de acero o de cristal.",
            "**Tres bolas** es una máquina de combos. Varias bolas rompen ladrillos mientras el combo sube, y solo se reinicia cuando una bola toca la pala.",
            "La **Bola de fuego** atraviesa los ladrillos, así que un tiro de fuego contra un muro grueso puede romper toda una línea de una vez.",
          ],
        },
      ],
    },
    {
      heading: "4. Usa los potenciadores, pero no los persigas",
      blocks: [
        {
          type: "p",
          text: "Perder una vida cuesta más de lo que te da cualquier potenciador. Así que la regla es sencilla: **la bola es lo primero**. Ve a por una cápsula solo cuando la bola esté arriba y alejándose de ti. Y apréndete las dos malas, **Encoger** y **Bola rápida**: deja que caigan.",
        },
        {
          type: "table",
          head: ["Potenciador", "Cómo sacarle partido"],
          rows: [
            [
              "Pala ancha",
              "Relájate y prueba tiros inclinados desde los extremos; una pala más ancha perdona las paradas tardías.",
            ],
            [
              "Tres bolas",
              "Manda las bolas extra a un túnel o a los ladrillos duros; no intentes salvar las tres.",
            ],
            [
              "Bola lenta",
              "Perfecta para los últimos ladrillos, cuando necesitas paradas tranquilas y precisas.",
            ],
            [
              "Pala pegajosa",
              "Atrapa, deslízate adonde quieras y toca para lanzar la bola justo donde apuntas.",
            ],
            [
              "Láser",
              "Coloca la pala bajo una columna de acero o cristal y deja que los láseres la vayan rompiendo.",
            ],
            [
              "Bola de fuego",
              "Mándala a la parte más gruesa del muro o directa al jefe.",
            ],
            [
              "Escudo",
              "Una red de seguridad para una bola: buen momento para probar un tiro arriesgado.",
            ],
            [
              "Imán",
              "Las cápsulas vienen a ti y puedes seguir mirando la bola. Ojo: también atrae las malas.",
            ],
          ],
        },
        {
          type: "p",
          text: "Los ladrillos de moneda siempre sueltan un potenciador, así que rómpelos pronto: cuanto antes llegue el poder, más parte del nivel te ayuda. En los niveles de «recoger las monedas», además, son el objetivo.",
        },
      ],
    },
    {
      heading: "5. Acaba rápido con los últimos ladrillos",
      blocks: [
        {
          type: "p",
          text: "Los dos o tres últimos ladrillos son los que más tiempo se llevan de un nivel. Dos costumbres ayudan:",
        },
        {
          type: "ol",
          items: [
            "**Mira dónde está el ladrillo y apunta a él.** A un ladrillo junto a una pared lateral se le da mejor con un tiro inclinado desde el extremo contrario de la pala, rebotando en la pared por el camino. Los ladrillos móviles se deslizan de lado a lado: tira adonde van, no adonde están.",
            "**Cambia el ángulo si fallas una y otra vez.** Si la bola sube y baja siempre por el mismo camino, atrápala con otra parte de la pala.",
          ],
        },
        {
          type: "p",
          text: "Mira también el objetivo del nivel. En uno de «liberar a los gatitos» solo tienes que romper las cestas (2 golpes cada una), y en uno de «llegar a una puntuación» puedes olvidarte del último ladrillo en cuanto tengas los puntos.",
        },
      ],
    },
    {
      heading: "6. Mantén la calma cuando todo se acelera",
      blocks: [
        {
          type: "p",
          text: "Los niveles avanzados tienen más filas, ladrillos más duros y una bola un poco más rápida, y la cápsula de Bola rápida la acelera aún más. Mantén la pala cerca del centro mientras la bola está arriba, así nunca estarás a más de media pantalla de donde baje. La pantalla completa agranda el tablero, y en el móvil eso ayuda mucho.",
        },
        {
          type: "p",
          text: "Cada 10 niveles toca un **jefe**: un gran bicho de ladrillos que aguanta muchos golpes, se desliza por arriba y suelta cápsulas malas. Esquiva lo que suelta, mantén la bola viva y ve desgastándolo; con Bola de fuego o Láser el combate dura mucho menos.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se apunta en Brick Breaker?",
      "Con la pala. El punto donde cae la bola fija el ángulo: el centro la manda casi recta hacia arriba y los extremos la sacan muy inclinada. Atrápala con la parte izquierda para mandarla a la izquierda y con la derecha para mandarla a la derecha.",
    ],
    [
      "¿Cuál es la mejor estrategia en Brick Breaker?",
      "Abrir una columna cerca de una pared lateral y mandar la bola por ella. Cuando la bola está por encima de los ladrillos, rompe muchos ella sola y suma un gran combo mientras tú esperas a que vuelva.",
    ],
    [
      "¿Cómo se consigue una puntuación alta?",
      "Con combos largos. Los puntos se multiplican mientras la bola rompe ladrillos sin tocar la pala, hasta ×5, así que los túneles, las cadenas de TNT y las tres bolas puntúan mucho más que los golpes sueltos. Las vidas que te quedan al final también suben la puntuación.",
    ],
    [
      "¿Cómo se vence a un jefe?",
      "Primero mantén la bola viva y golpea al jefe cada vez que se cruce en su camino. Esquiva las cápsulas malas que suelta y atrapa una Bola de fuego o un Láser si caen: acaban con él mucho más rápido.",
    ],
    [
      "¿Hay que atrapar siempre los potenciadores?",
      "No. Solo cuando la bola está bien arriba, y nunca Encoger ni Bola rápida. Dejar escapar un potenciador bueno no cuesta nada, pero perder la bola te cuesta una vida.",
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
