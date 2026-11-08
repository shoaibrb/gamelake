import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-air-hockey",
  slug: "reglas-del-air-hockey",
  game: "airhockey",
  title: "Reglas del air hockey: cómo se juega, cómo se puntúa y faltas",
  seoTitle: "Reglas del air hockey: cómo jugar y puntuar | GameLake",
  description:
    "Reglas del air hockey fáciles: la mesa, los mazos y el disco, cómo cuentan los goles, quién saca, la regla de los 7 segundos, las faltas y el partido a 7.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "En el air hockey (o hockey de aire), dos jugadores se colocan en los extremos opuestos de una mesa y usan un mazo para meter un disco en la portería del otro. **Cada gol vale un punto y gana la partida el primero que llega a 7.** Solo puedes golpear el disco en tu mitad, saca el jugador que acaba de recibir el gol, y tocar el disco con la mano es falta.",
  sections: [
    {
      heading: "La mesa, los mazos y el disco",
      blocks: [
        {
          type: "p",
          text: "Una mesa de air hockey es una superficie lisa con bandas en los bordes y llena de agujeritos. Un ventilador sopla aire hacia arriba a través de ellos, así que el disco flota sobre un fino colchón de aire y se desliza casi sin rozamiento. En el centro de cada banda del fondo hay una portería en forma de ranura, y una **línea central** divide la mesa en dos mitades, una para cada jugador.",
        },
        {
          type: "p",
          text: "Cada jugador lleva un **mazo** (también llamado empujador, pala o paleta), y el disco redondo y plano que se golpea es el **disco** o puck. En la versión de GameLake la mesa es un estadio de neón brillante, tu mazo es el verde lima reluciente, Hops juega con el rosa y el disco es una pieza blanca perla llamada la perla, pero se juega igual.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [250, 690],
            hop: [250, 110],
            puck: [250, 560],
            zones: [[6, 404, 488, 390]],
            maxWidth: 300,
          },
          alt: "Una mesa de air hockey en vertical. La mitad de abajo está sombreada en verde lima: es tu mitad, con tu mazo verde lima delante de tu portería. El mazo rosa de Hops protege la portería de arriba, y la perla está en tu lado de la línea central.",
          caption:
            "Tu mitad es la sombreada: solo puedes jugar el disco ahí. Hops defiende la portería de arriba.",
        },
      ],
    },
    {
      heading: "Cómo se juega un partido",
      blocks: [
        {
          type: "ol",
          items: [
            "**Inicio.** El primer saque se decide con un saque neutral o lanzando una moneda. En GameLake siempre empiezas tú, con la perla en tu lado.",
            "**Mete el disco en la otra portería.** Golpéalo con el mazo, recto o rebotando en las bandas. Un gol cuenta cuando el disco cae dentro de la portería.",
            "**Defiende tu portería.** Entre tiro y tiro, mantén el mazo entre el disco y tu portería.",
            "**Después de un gol, saca el jugador que lo ha recibido.** Recibe el disco en su lado y lo vuelve a poner en juego.",
            "**Gana el primero que llega a 7.** Siete puntos es la partida estándar del reglamento oficial, y también la duración de todos los partidos en GameLake.",
          ],
        },
        {
          type: "tip",
          text: "¿Quieres probarlo ya? [Juega gratis al Air Hockey](/es/juegos/air-hockey/) contra Hops la tortuga. En Fácil es lento y a menudo llega tarde, así que es un buen sitio para aprender.",
        },
      ],
    },
    {
      heading: "El reglamento oficial del air hockey, en palabras sencillas",
      blocks: [
        {
          type: "p",
          text: "Los torneos en Estados Unidos siguen las reglas de la US Air-Table Hockey Association (USAA). No las necesitas todas para una partida entre amigos, pero estas son las que vale la pena conocer:",
        },
        {
          type: "table",
          head: ["Regla", "Qué significa"],
          rows: [
            [
              "Partida a 7",
              "El primer jugador que marca siete puntos gana la partida. Los encuentros suelen jugarse a varias partidas.",
            ],
            [
              "Quédate en tu mitad",
              "Tu mazo puede pasar un poco por encima de la línea central, pero nunca cruzarla del todo.",
            ],
            [
              "Regla de los siete segundos",
              "Cuando el disco está en tu lado, tienes siete segundos para mandarlo al otro lado de la línea central. Retenerlo más tiempo es falta (la primera vez en un encuentro es un aviso).",
            ],
            [
              "Qué cuenta como gol",
              "El disco tiene que caer dentro de la portería. Un disco que rebota y sale de la boca de la portería no cuenta.",
            ],
            [
              "Saque después de un gol",
              "El jugador que ha recibido el gol se queda con el disco para el siguiente saque.",
            ],
            [
              "Nada de tocar con la mano",
              "Tocar el disco con la mano, el brazo o el cuerpo es falta.",
            ],
            [
              "Nada de pisar el disco",
              "Poner el mazo encima del disco para atraparlo es falta.",
            ],
            [
              "Sanción",
              "Una falta normal da el disco a tu rival. Las graves (como parar un gol con la mano) le dan un tiro libre a tu portería.",
            ],
          ],
          caption: "Lo principal de las reglas de la USAA para el air hockey.",
        },
        {
          type: "p",
          text: "GameLake mantiene lo que importa en una pantalla: partida a 7, tu propia mitad, goles que cuentan cuando la perla entra en la boca de la portería, y saque para quien ha recibido el gol. No hay mano con la que tocar el disco ni reloj de posesión, así que puedes tomarte tu tiempo para preparar el tiro.",
        },
      ],
    },
    {
      heading: "Dónde ponerse: la línea de defensa",
      blocks: [
        {
          type: "p",
          text: "El primer hábito que gana partidos es dónde esperas. Imagina una línea que va del **centro de tu portería** al **disco** y colócate sobre esa línea, un poco por delante de tu portería. Así, cualquier tiro recto tiene que pasar por tu mazo, y solo necesitas deslizarte un poco para parar una carambola.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [226, 686],
            hop: [104, 186],
            puck: [132, 252],
            guardLine: true,
            spots: [[226, 686]],
            maxWidth: 300,
          },
          alt: "Hops está a punto de golpear la perla desde arriba a la izquierda. Una línea discontinua va del centro de tu portería a la perla, y tu mazo verde lima está sobre esa línea, un poco por delante de tu portería, dentro de un círculo verde lima.",
          caption:
            "Colócate en la línea que va del centro de tu portería al disco, un poco adelantado.",
        },
        {
          type: "p",
          text: "Si te adelantas demasiado, dejas sitio para que una carambola se cuele por detrás; si te pegas a la línea de gol, no te da tiempo a reaccionar. Uno o dos mazos por delante de la portería es un buen punto de partida.",
        },
      ],
    },
    {
      heading: "Cómo golpear el disco",
      blocks: [
        {
          type: "p",
          text: "Un golpe de mazo funciona como un choque: el disco se lleva la velocidad del mazo. Si tocas el disco con suavidad, solo lo empujas un poco; si **lo atraviesas con el golpe**, sale volando. Pasa en una mesa de verdad y en la física de GameLake, donde el movimiento del mazo pasa a la perla. Si golpeas lo bastante fuerte, es un **tiro potente**: la perla brilla en ámbar, deja una estela y su velocidad aparece en km/h.",
        },
        {
          type: "ul",
          items: [
            "**Colócate detrás del disco**, en el lado contrario a donde quieres mandarlo, y muévete a través de él hacia tu objetivo.",
            "**Golpéalo con el centro del mazo** para un tiro recto. Los golpes de refilón lo mandan en diagonal.",
            "**Golpea con un movimiento lateral para hacer una curva.** En el juego de GameLake, ese barrido le da efecto a la perla y se curva por el camino; el efecto se va perdiendo, y una banda lo quita casi del todo.",
            "**No lo persigas al otro lado de la línea central.** Allí no puedes seguirlo de todas formas: golpea y vuelve a tu línea de defensa.",
            "**Nunca empujes el disco hacia tu propia portería.** Si está detrás de tu mazo, rodéalo primero.",
          ],
        },
        {
          type: "tip",
          text: "¿No sabes dónde ponerte o qué tirar? Activa **Enséñame** en el juego: Hops marca el sitio para tu mazo y dibuja el camino de la perla para un buen tiro, con una frase que explica por qué. Los partidos con ayuda son práctica y no cuentan en tu historial.",
        },
      ],
    },
    {
      heading: "Dos jugadores, partidas online y modo Fiesta",
      blocks: [
        {
          type: "p",
          text: "En GameLake también puedes jugar contra un amigo en la misma pantalla. Elige **2 jugadores**: en el móvil, uno arrastra el mazo de abajo y el otro el de arriba; en el ordenador, el jugador 1 usa el ratón o W A S D y el jugador 2 las flechas. Las reglas son las mismas y gana el primero que llega a 7.",
        },
        {
          type: "p",
          text: "Para jugar con alguien que no está a tu lado, elige **En línea**. Partida rápida te empareja con la próxima persona que busque, o puedes invitar a un amigo con el enlace o el código de una mesa privada. Es en tiempo real, uno contra uno, con las mismas reglas y también a 7.",
        },
        {
          type: "p",
          text: "Si te apetece algo más loco, prueba el modo **Fiesta** contra Hops. En la mesa aparecen fichas brillantes, y al pasar la perla por una consigues un poder: **Dos perlas** (una segunda perla durante 12 segundos), **Portería grande** (la portería rival se ensancha durante 10 segundos) o **Escudo** (una barrera delante de tu portería durante 10 segundos que para un tiro). Los partidos normales no tienen poderes.",
        },
        {
          type: "tip",
          text: "¿Juegas en el móvil? Pon la pantalla completa para que la mesa sea más grande. Y cuando se gana un partido, el gol de la victoria se repite a cámara lenta; toca para saltarlo.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántos puntos hacen falta para ganar al air hockey?",
      "Siete. Según el reglamento oficial, el primer jugador que marca siete puntos gana la partida, y los partidos de GameLake también son a 7.",
    ],
    [
      "¿Qué es la regla de los 7 segundos en el air hockey?",
      "Cuando el disco está en tu lado de la línea central, tienes siete segundos para devolverlo al otro lado. Retenerlo más tiempo es falta y el disco pasa a tu rival (la primera vez en un encuentro solo es un aviso).",
    ],
    [
      "¿Quién saca después de un gol en el air hockey?",
      "El jugador que acaba de recibir el gol. Se queda con el disco en su lado para el siguiente saque.",
    ],
    [
      "¿Se puede cruzar la línea central en el air hockey?",
      "Tu mazo puede pasar un poco por encima, pero nunca puede cruzar la línea central del todo. En el juego de GameLake, tu mazo se queda en tu mitad.",
    ],
    [
      "¿Es falta tocar el disco con la mano?",
      "Sí. Tocar el disco con cualquier parte del cuerpo es falta. Poner el mazo encima del disco para atraparlo también es falta.",
    ],
    [
      "¿Se puede jugar al air hockey online con un amigo?",
      "Sí. En el [Air Hockey de GameLake](/es/juegos/air-hockey/), elige En línea y luego Partida rápida para jugar con la próxima persona que busque, o invita a un amigo con el enlace de una mesa privada. Los partidos son en tiempo real y a 7 goles.",
    ],
  ],
  related: [
    "air-hockey-tips",
    "air-hockey-history",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
