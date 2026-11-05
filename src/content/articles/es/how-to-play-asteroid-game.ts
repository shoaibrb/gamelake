import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-asteroid-game",
  slug: "como-jugar-juego-de-asteroides",
  game: "spacerocks",
  title: "Cómo jugar al juego de asteroides: reglas y controles",
  seoTitle: "Cómo jugar al juego de asteroides: reglas | GameLake",
  description:
    "Reglas del juego de asteroides explicadas fácil: girar, volar y disparar, rocas que se parten en tres tamaños, bordes, platillos, oleadas y naves extra.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "En un juego de asteroides pilotas una pequeña nave que puede **girar, volar hacia delante y disparar**, y tienes que romper las rocas que flotan por la pantalla. Cada impacto parte una roca en dos: **grande → mediana → pequeña**, y las pequeñas se deshacen del todo. Rompe todas las rocas para acabar la oleada, cuidado con los platillos que te disparan y recuerda que todo **da la vuelta por los bordes**. La partida termina cuando te dan con la última nave.",
  sections: [
    {
      heading: "El objetivo",
      blocks: [
        {
          type: "p",
          text: "Sumas puntos rompiendo rocas y derribando platillos, e intentas sobrevivir el mayor tiempo posible. No hay último nivel: cada oleada trae más rocas, un poco más rápidas, hasta que una roca o un platillo acaba contigo. Lo que cuenta es tu puntuación, ya sea para superar tu récord, el de un amigo o el del Diario de hoy.",
        },
        {
          type: "p",
          text: "En GameLake el juego se llama [Rocas espaciales](/es/juegos/juego-de-naves-espaciales/). Hops, la tortuga, pilota una nave nenúfar por un cielo nocturno lleno de estrellas, las rocas son bultos simpáticos de color lavanda, gris y arena, y los platillos tienen caritas sonrientes. Las reglas son las del arcade clásico.",
        },
      ],
    },
    {
      heading: "Controles: girar, volar y disparar",
      blocks: [
        {
          type: "p",
          text: "Tu nave solo sabe hacer tres cosas, y todas las demás habilidades salen de combinarlas:",
        },
        {
          type: "table",
          head: ["Acción", "Teclado", "Móvil: Mando", "Móvil: Apuntar"],
          rows: [
            [
              "Girar",
              "← → o A D",
              "Botones ↺ y ↻",
              "Toca el cielo: la nave gira hacia tu dedo",
            ],
            ["Volar hacia delante", "↑ o W", "Botón ▲", "Mantén el botón Volar"],
            [
              "Disparar",
              "Espacio (mantenlo para seguir disparando)",
              "Botón Disparar",
              "Dispara sola mientras tocas el cielo",
            ],
            ["Pausa", "P o Esc", "❚❚ bajo el cielo", "❚❚ bajo el cielo"],
          ],
        },
        {
          type: "p",
          text: "En el móvil, elige Apuntar o Mando debajo del cielo. Fácil empieza en Apuntar y los demás modos en Mando, y el juego recuerda lo que elijas.",
        },
        {
          type: "p",
          text: "La nave da una vuelta completa en un segundo y medio, más o menos, así que es más rápido girar hacia una roca que rodearla volando. Si mantienes Disparar, la nave sigue disparando, unos seis o siete disparos por segundo, pero solo puede haber **cuatro disparos tuyos** en pantalla a la vez (cinco en Fácil). Cada disparo recorre algo más de medio cielo antes de apagarse.",
        },
      ],
    },
    {
      heading: "Inercia: la nave sigue deslizándose",
      blocks: [
        {
          type: "p",
          text: "No hay freno. Cuando sueltas Volar, la nave sigue deslizándose en la misma dirección y solo va frenando poco a poco, como pasa en el espacio. Para pararte, date la vuelta hacia el lado contrario y da un toque corto a Volar. Para cambiar de dirección, gira primero y luego vuela; el nuevo empujón se suma al movimiento que ya llevabas.",
        },
        {
          type: "tip",
          text: "Los toques cortos a Volar se controlan mucho mejor que mantenerlo pulsado. Una nave que va demasiado rápido es la forma más habitual de perder una vida.",
        },
      ],
    },
    {
      heading: "Los bordes: no hay paredes",
      blocks: [
        {
          type: "p",
          text: "El cielo no tiene bordes. Si sales por la derecha, apareces por la izquierda a la misma altura; si sales por arriba, vuelves por abajo. Las rocas, los platillos y tus disparos también dan la vuelta, así que una roca puede darte por detrás después de cruzar un borde, y un disparo que sale por un lado todavía puede acertar algo en el otro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [880, 480], heading: 0 },
            arrows: [
              { from: [930, 480], to: [995, 480] },
              { from: [5, 480], to: [110, 480] },
            ],
            shots: [[60, 300]],
            rocks: [
              { at: [130, 300], size: 2, ring: "lime" },
              { at: [520, 160], size: 3 },
              { at: [470, 800], size: 1, v: [-90, 50] },
            ],
            lines: [
              [
                [900, 300],
                [998, 300],
              ],
              [
                [2, 300],
                [50, 300],
              ],
            ],
          },
          alt: "El cielo nocturno con un borde discontinuo. La nave de Hops está cerca del borde derecho apuntando a la derecha; una flecha sale por el borde derecho y otra entra por el izquierdo a la misma altura. Un disparo que salió por la derecha está a punto de dar a una roca mediana junto al borde izquierdo.",
          caption:
            "Si sales por un borde, vuelves por el contrario. Los disparos también, así que la roca de la izquierda se puede alcanzar desde la derecha.",
        },
      ],
    },
    {
      heading: "Las rocas se parten: grandes, medianas y pequeñas",
      blocks: [
        {
          type: "p",
          text: "Cada roca que alcanzas se rompe. Una roca **grande** se parte en dos **medianas**, una mediana se parte en dos **pequeñas**, y una pequeña se deshace. Los trozos salen disparados en nuevas direcciones y los más pequeños van más rápido, así que un cielo que empezó con cuatro rocas lentas puede llenarse enseguida con una docena de rocas veloces.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [0, 0, 1000, 420],
            rocks: [
              { at: [150, 190], size: 3, label: "20" },
              { at: [470, 110], size: 2, v: [70, -30] },
              { at: [470, 270], size: 2, label: "50", v: [60, 40] },
              { at: [790, 70], size: 1 },
              { at: [880, 150], size: 1 },
              { at: [790, 250], size: 1 },
              { at: [880, 330], size: 1, label: "100" },
            ],
            arrows: [
              { from: [250, 190], to: [380, 190], color: "cream" },
              { from: [560, 190], to: [700, 190], color: "cream" },
            ],
          },
          alt: "Una roca grande de color lavanda que vale 20 puntos, una flecha hacia dos rocas medianas grises que valen 50 y otra flecha hacia cuatro rocas pequeñas color arena que valen 100.",
          caption:
            "Una roca grande se convierte en dos medianas y luego en cuatro pequeñas: 20 + 2 × 50 + 4 × 100 = 520 puntos en total.",
        },
        {
          type: "table",
          head: ["Objetivo", "Puntos", "Qué pasa"],
          rows: [
            ["Roca grande", "20", "Se parte en 2 rocas medianas"],
            ["Roca mediana", "50", "Se parte en 2 rocas pequeñas"],
            ["Roca pequeña", "100", "Se deshace del todo"],
            ["Platillo grande", "200", "Desaparece"],
            ["Platillo pequeño", "1.000", "Desaparece"],
          ],
        },
        {
          type: "p",
          text: "Los puntos son los mismos en todos los modos. Chocar con una roca también la rompe y te da sus puntos, pero te cuesta una nave.",
        },
      ],
    },
    {
      heading: "Los platillos",
      blocks: [
        {
          type: "p",
          text: "De vez en cuando entra un platillo por la izquierda o por la derecha, se balancea arriba y abajo y sale por el otro lado si no lo derribas. El **platillo grande** dispara en direcciones al azar. El **platillo pequeño** vale cinco veces más porque apunta a tu nave, fallando solo por poco. En Medio el platillo pequeño empieza a salir desde la oleada 3, en Difícil desde la oleada 2 y en Fácil nunca.",
        },
        {
          type: "p",
          text: "Los disparos de los platillos rompen las rocas que tocan, y un platillo que choca con una roca se destruye con ella, pero ninguna de las dos cosas te da puntos. Además, los platillos llegan antes cuando quedan pocas rocas, así que no puedes alargar una oleada para siempre.",
        },
      ],
    },
    {
      heading: "Oleadas, vidas y naves extra",
      blocks: [
        {
          type: "ul",
          items: [
            "**Oleadas**: en Medio, la oleada 1 empieza con 4 rocas grandes (3 en Fácil, 5 en Difícil) que entran por los bordes. Cada oleada nueva suma dos más, hasta 9 (7 en Fácil, 10 en Difícil), y las rocas van un poco más rápido en cada oleada.",
            "**Superar una oleada**: rompe todas las rocas. Tras una pausa corta llega la siguiente. Tu nave conserva su sitio y su velocidad.",
            "**Naves**: empiezas con 3 (5 en Fácil). Cuando te dan, la siguiente nave aparece en el centro en cuanto no hay ninguna roca demasiado cerca, y durante un par de segundos no la pueden alcanzar.",
            "**Naves extra**: una cada 10.000 puntos (cada 5.000 en Fácil), hasta 9 a la vez.",
            "**Fin de la partida**: cuando te dan con la última nave. Superar 1, 3 o 5 oleadas da una, dos o tres estrellas.",
          ],
        },
      ],
    },
    {
      heading: "Modos: Fácil, Medio, Difícil, Diario y Carrera",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Qué cambia"],
          rows: [
            [
              "Fácil",
              "5 naves, rocas más lentas, solo platillos grandes y tranquilos, una zona de choque más pequeña y más tiempo a salvo tras cada nave nueva",
            ],
            [
              "Medio",
              "La sensación del arcade clásico: 3 naves, 4 rocas grandes al empezar y platillos pequeños desde la oleada 3",
            ],
            [
              "Difícil",
              "Rocas más rápidas, 5 rocas grandes al empezar y platillos pequeños con buena puntería desde la oleada 2",
            ],
            [
              "Diario",
              "Reglas de Medio con las mismas rocas en cada oleada para todo el mundo hoy",
            ],
            [
              "Carrera",
              "Juega contra alguien online: la misma partida en Medio para los dos y gana la mejor puntuación tras 3 minutos",
            ],
          ],
        },
        {
          type: "p",
          text: "En una carrera, el servidor de la mesa repite cada movimiento tuyo para comprobar tu puntuación, así que las puntuaciones que ves son reales. Si pierdes tu última nave antes de tiempo, tu puntuación sigue contando y el otro jugador continúa hasta que se acabe el reloj.",
        },
      ],
    },
    {
      heading: "Aspecto clásico y Enséñame",
      blocks: [
        {
          type: "p",
          text: "Rocas espaciales es la versión propia de GameLake del clásico arcade de 1979 Asteroids. Activa el **Aspecto clásico** debajo del juego para cambiar el lago nocturno por líneas blancas brillantes sobre una pantalla negra, con un marcador de estilo vectorial en la esquina, como en un viejo monitor vectorial. Las reglas no cambian.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            classic: true,
            window: [150, 150, 700, 500],
            ship: { at: [500, 420], heading: -60, thrust: true },
            rocks: [
              { at: [300, 260], size: 3 },
              { at: [700, 300], size: 2 },
              { at: [640, 560], size: 1 },
            ],
            shots: [
              [545, 340],
              [575, 290],
            ],
            saucer: { at: [380, 560] },
          },
          alt: "El Aspecto clásico: rocas dibujadas con contorno blanco, una nave triangular con una pequeña llama, dos disparos cuadrados y un platillo de contorno sobre fondo negro.",
          caption:
            "Aspecto clásico: el mismo juego dibujado con líneas vectoriales brillantes.",
        },
        {
          type: "p",
          text: "Activa **Enséñame** y el juego va un poco más lento mientras Hops te ayuda: rodea la roca que está a punto de alcanzarte, dibuja una línea de puntos hasta el sitio donde tu disparo se encontrará con ella y te avisa cuando vuelas demasiado rápido. Las partidas con ayuda son de práctica, así que no cuentan como récord. Para ir más allá de las reglas, lee [nuestros trucos para conseguir un récord](/es/guias/trucos-juego-de-asteroides/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega al juego de asteroides?",
      "Gira la nave, vuela hacia delante y dispara a las rocas. Cada impacto parte una roca (la grande en dos medianas, la mediana en dos pequeñas y las pequeñas se deshacen). Rompe todas las rocas para acabar la oleada, esquiva los platillos y sus disparos, y sigue hasta que te den con la última nave.",
    ],
    [
      "¿Cuáles son los controles en el ordenador?",
      "Las flechas izquierda y derecha (o A y D) giran, la flecha arriba (o W) vuela hacia delante, Espacio dispara y P pone la pausa.",
    ],
    [
      "¿Se puede jugar en el móvil?",
      "Sí. Elige Apuntar para tocar el cielo donde quieras disparar (la nave gira y dispara sola, y un botón Volar te mueve) o Mando para tener los botones de girar y volar a la izquierda y un botón Disparar a la derecha.",
    ],
    [
      "¿Cuántos puntos valen las rocas?",
      "Las rocas grandes 20, las medianas 50 y las pequeñas 100. Un platillo grande vale 200 y uno pequeño 1.000. Una roca grande rota hasta no dejar nada vale 520 en total.",
    ],
    [
      "¿Cómo se consiguen vidas extra?",
      "Ganas una nave extra cada 10.000 puntos (cada 5.000 en Fácil), hasta tener 9 naves a la vez.",
    ],
    [
      "¿Hay un botón de hiperespacio?",
      "No. Rocas espaciales se queda en girar, volar y disparar. Una nave nueva no puede ser alcanzada durante un par de segundos, y Fácil te da a cambio una zona de choque más pequeña y más naves.",
    ],
  ],
  related: [
    "asteroid-game-tips",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
