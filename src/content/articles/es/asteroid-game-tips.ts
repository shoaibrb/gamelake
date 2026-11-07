import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "asteroid-game-tips",
  slug: "trucos-juego-de-asteroides",
  game: "spacerocks",
  title: "Trucos para el juego de asteroides: cómo hacer un récord",
  seoTitle: "Trucos para el juego de asteroides | GameLake",
  description:
    "Cómo sumar muchos puntos en un juego de asteroides: quédate en el centro, toques cortos, apunta por delante, una roca grande cada vez y platillos primero.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para hacer un récord en un juego de asteroides, **quédate cerca del centro** y deja que las rocas vengan a ti, usa **toques cortos de propulsión** en vez de mantenerla, **apunta adonde va la roca** y no adonde está, y **rompe las rocas grandes de una en una** para que el cielo nunca se llene de trocitos rápidos. Dispara **primero a los platillos**: te devuelven los disparos y el pequeño vale 1.000 puntos.",
  sections: [
    {
      heading: "1. Quédate cerca del centro y no vueles rápido",
      blocks: [
        {
          type: "p",
          text: "El sitio más seguro del cielo es donde tienes más tiempo para reaccionar, y suele ser cerca del centro, con espacio libre alrededor. Las rocas llegan desde todos los lados y cruzan los bordes, así que una nave aparcada junto a un borde puede recibir el golpe de algo que todavía no ha visto.",
        },
        {
          type: "p",
          text: "La nave conserva su velocidad cuando sueltas la propulsión, y una nave rápida tiene menos tiempo para esquivar que una lenta. La mayoría de las naves se pierden por volar rápido hacia un grupo de rocas. Usa **toques cortos** para colocarte en un sitio mejor y después gira y dispara desde ahí. Si vas demasiado rápido, date la vuelta y da un toque hacia el otro lado.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [500, 500], heading: -30 },
            rocks: [
              { at: [760, 300], size: 2, v: [-110, 85], ring: "orange" },
              { at: [180, 230], size: 3, v: [60, -20] },
              { at: [260, 780], size: 1, v: [-80, 40] },
              { at: [820, 790], size: 3, v: [40, 30] },
            ],
            shots: [[560, 465]],
          },
          alt: "La nave de Hops en el centro del cielo. Una roca mediana arriba a la derecha está rodeada en naranja y su flecha apunta a la nave. Las demás rocas se alejan.",
          caption:
            "Desde el centro ves todo lo que se acerca. Ocúpate primero de la roca marcada: es la única que viene hacia ti.",
        },
      ],
    },
    {
      heading: "2. Apunta adonde estará la roca",
      blocks: [
        {
          type: "p",
          text: "Tus disparos son rápidos, pero no instantáneos. Un disparo recorre un tercio del cielo en medio segundo, y mientras tanto la roca sigue moviéndose. Contra una roca que se desplaza de lado, apunta un poco **por delante de ella**, sobre su camino, para que el disparo y la roca lleguen al mismo sitio. Las rocas pequeñas son las más rápidas, así que necesitan más adelanto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [300, 150, 600, 520],
            ship: { at: [500, 600], heading: -57 },
            rocks: [{ at: [750, 300], size: 2, v: [-90, 0], ring: "lime" }],
            lines: [
              [
                [500, 600],
                [696, 300],
              ],
            ],
            shots: [[565, 500]],
          },
          alt: "La nave dispara hacia arriba a la derecha. Una roca mediana se mueve hacia la izquierda; una línea discontinua va de la nave a un punto justo a la izquierda de la roca, donde el disparo la alcanzará.",
          caption:
            "La roca va hacia la izquierda, así que la nave apunta al final de la línea discontinua, no a la roca. Ahí es donde se encuentran.",
        },
        {
          type: "p",
          text: "Las rocas cercanas casi no necesitan adelanto; las lejanas, más. Si no lo tienes claro, dispara una ráfaga corta que barra el camino de la roca: con hasta cuatro disparos en el aire a la vez, alguno suele acertar. En GameLake, **Enséñame** dibuja justo esta línea discontinua, desde la nave hasta el punto de encuentro, y es una forma rápida de cogerle el truco.",
        },
      ],
    },
    {
      heading: "3. Rompe las rocas grandes de una en una",
      blocks: [
        {
          type: "p",
          text: "Cada roca grande se convierte en dos medianas y luego en cuatro pequeñas, y en cada paso los trozos van más rápido y cuesta más acertarles. Si disparas a todas las rocas grandes enseguida, pronto tendrás el cielo lleno de rocas pequeñas y veloces que van en todas direcciones.",
        },
        {
          type: "p",
          text: "Mejor elige una roca grande, rómpela y persigue sus trozos antes de tocar la siguiente. Así el cielo se sigue entendiendo y las rocas grandes y lentas que flotan por los bordes son fáciles de vigilar. Además es bueno para tu puntuación: cada trozo pequeño vale 100, cinco veces lo que una roca grande.",
        },
        {
          type: "tip",
          text: "Cuando solo queden una o dos rocas pequeñas, no te precipites. Los platillos aparecen antes al final de una oleada, así que asegúrate de ver todo el cielo antes de terminarla.",
        },
      ],
    },
    {
      heading: "4. Dispara primero a los platillos",
      blocks: [
        {
          type: "p",
          text: "Un platillo es lo único del cielo que te devuelve los disparos. El grande dispara en direcciones al azar, algo peligroso cuando el cielo está lleno. El pequeño apunta hacia ti, fallando solo por poco, y vale **1.000 puntos**, tanto como diez rocas pequeñas. Cuando entre cualquiera de los dos por un lado, gira y ocúpate de él antes de volver a las rocas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [100, 200, 800, 560],
            ship: { at: [420, 600], heading: -40 },
            saucer: { at: [760, 330], small: true },
            rocks: [{ at: [250, 330], size: 2, v: [70, 40] }],
            lines: [
              [
                [420, 600],
                [745, 330],
              ],
            ],
            arrows: [{ from: [800, 330], to: [880, 360], color: "orange" }],
          },
          alt: "Un platillo pequeño rosa a la derecha que se aleja. La nave le apunta con una línea discontinua y deja de momento una roca mediana.",
          caption:
            "El platillo pequeño te apunta y vale 1.000. Derríbalo antes de que vuelva a disparar y luego vuelve a las rocas.",
        },
        {
          type: "p",
          text: "Los disparos y choques de los platillos también rompen rocas, pero esos puntos no son para ti. Si un platillo choca con una roca, desaparece y con él tu oportunidad de llevarte sus puntos.",
        },
      ],
    },
    {
      heading: "5. Aprovecha los bordes",
      blocks: [
        {
          type: "p",
          text: "Como el cielo da la vuelta, tus disparos también. A una roca que acaba de cruzar el borde izquierdo le puedes dar disparando por el borde derecho, y muchas veces es un tiro más corto que girar del todo. El mismo truco te salva cuando estás en apuros: si te dejas llevar por un borde, apareces en el lado contrario, lejos del montón de rocas.",
        },
        {
          type: "p",
          text: "Pero recuerda que las rocas también dan la vuelta. Antes de quedarte cerca de un borde, echa un vistazo al borde opuesto por si algo está a punto de cruzar.",
        },
      ],
    },
    {
      heading: "6. Saca partido a cada nave",
      blocks: [
        {
          type: "ul",
          items: [
            "**Después de un choque**, la nave siguiente espera a que el centro esté despejado y luego no la pueden alcanzar durante un par de segundos. Usa ese tiempo para girar hacia la roca más cercana, no para salir volando.",
            "**Las naves extra** llegan cada 10.000 puntos (5.000 en Fácil). Los platillos y las rocas pequeñas son el camino rápido.",
            "**Cuenta tus disparos.** Solo puede haber cuatro en el aire (cinco en Fácil). Si los gastas en una roca lejana, puede que no te quede ninguno para una cercana.",
            "**Chocar con una roca** la rompe y te da sus puntos, pero te cuesta una nave. Nunca merece la pena.",
          ],
        },
      ],
    },
    {
      heading: "Practica con el Diario y compite con un amigo",
      blocks: [
        {
          type: "p",
          text: "El **Diario** da a todo el mundo las mismas rocas en cada oleada, así que es una forma justa de comparar puntuaciones con tus amigos y de practicar el mismo comienzo varias veces. En una **Carrera**, tú y otro jugador vuelan la misma partida en Medio durante tres minutos y gana la mejor puntuación. Un jugador prudente que conserva sus naves suele ganar a uno que suma rápido y choca pronto.",
        },
        {
          type: "p",
          text: "Rocas espaciales sigue las reglas del arcade de 1979 Asteroids, así que estos trucos sirven en casi todos los juegos de este tipo. ¿Eres nuevo? Empieza por [cómo jugar al juego de asteroides](/es/guias/como-jugar-juego-de-asteroides/) y luego [juega a Rocas espaciales](/es/juegos/juego-de-naves-espaciales/) en Fácil con Enséñame activado.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia en un juego de asteroides?",
      "Quédate cerca del centro, muévete con toques cortos de propulsión, apunta adonde van las rocas, rompe las rocas grandes de una en una y dispara a los platillos en cuanto aparezcan.",
    ],
    [
      "¿Es mejor moverse o quedarse quieto?",
      "Casi siempre, quedarse quieto y girar. Moverse rápido es la forma más habitual de chocar. Muévete solo para salir del camino de una roca o ir a un espacio libre, con toques cortos.",
    ],
    [
      "¿Por qué siempre me dan por detrás?",
      "Las rocas y los disparos de los platillos dan la vuelta por los bordes. Lo que sale por un lado vuelve por el otro, así que aléjate de los bordes y mira al otro lado antes de quedarte quieto.",
    ],
    [
      "¿Qué objetivos dan más puntos?",
      "El platillo pequeño (1.000 puntos), luego el platillo grande (200) y las rocas pequeñas (100). Las rocas medianas valen 50 y las grandes 20.",
    ],
    [
      "¿Cómo consigo más vidas?",
      "Suma 10.000 puntos por cada nave extra (5.000 en Fácil). Puedes tener hasta 9 naves.",
    ],
  ],
  related: [
    "how-to-play-asteroid-game",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
