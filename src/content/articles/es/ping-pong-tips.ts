import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ping-pong-tips",
  slug: "trucos-ping-pong",
  game: "pingpong",
  title: "Trucos de ping pong: cómo ganar más puntos",
  seoTitle: "Trucos de ping pong: ángulos, efecto y estrategia | GameLake",
  description:
    "Trucos de ping pong para ganar puntos: golpea con el borde de la paleta, usa las bandas, dale efecto, apunta lejos de tu rival y vuelve al centro.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "La forma más rápida de ganar más puntos al ping pong es **dejar de devolver la pelota por el centro**. Recíbela con el borde de la paleta para mandarla en ángulo, apunta al lado que tu rival no cubre y vuelve al centro después de cada golpe. Dale **efecto** moviendo la paleta al golpear, y empieza a moverte en cuanto tu rival golpee.",
  sections: [
    {
      heading: "1. Golpea con los bordes, no con el centro",
      blocks: [
        {
          type: "p",
          text: "En el [juego de ping pong de GameLake](/es/juegos/ping-pong-online/) la pelota sale de tu paleta con un ángulo que depende del punto donde la toca. El centro la devuelve recta, que es la pelota más fácil de devolver del mundo. Cuanto más cerca del borde, más inclinada sale, hasta unos 54 grados respecto a la recta en el mismo extremo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 150,
            hop: 150,
            shot: { u: 0.9 },
            maxWidth: 320,
          },
          alt: "Una mesa de ping pong vista desde arriba. Una línea de puntos sale del borde derecho de la paleta verde lima de abajo, cruza la red muy inclinada, rebota en la banda derecha (punto lima) y llega al otro lado, muy a la izquierda de la paleta naranja.",
          caption:
            "Trazado con la física del juego: una pelota que sale del borde derecho de tu paleta rebota en la banda y llega lejos del centro.",
        },
        {
          type: "p",
          text: "Para usarlo, llega pronto a la pelota y colócate un poco a un lado, para que toque la parte de la paleta que tú elijas. Perseguir la pelota en el último momento casi siempre acaba en un golpe con el centro.",
        },
      ],
    },
    {
      heading: "2. Apunta lejos de tu rival",
      blocks: [
        {
          type: "p",
          text: "Mira la otra paleta antes de golpear. Si está a la izquierda, manda la pelota a la derecha, y al revés. Así tu rival tiene que recorrer todo el ancho de la mesa, y cuanto más rápido va el peloteo, menos tiempo tiene para hacerlo.",
        },
        {
          type: "p",
          text: "Eso es justo lo que hace Hops en Difícil: recibe la pelota fuera del centro a propósito para que salga lejos de tu paleta. Fíjate hacia dónde se inclina y lo verás venir.",
        },
      ],
    },
    {
      heading: "3. Lee las bandas",
      blocks: [
        {
          type: "p",
          text: "Una pelota inclinada rebota en la banda lateral con el mismo ángulo con el que llegó, como la luz en un espejo. Los principiantes corren hacia donde va la pelota y llegan a la banda justo cuando rebota y se aleja. En lugar de eso, imagina el rebote y ve adonde la pelota va a **volver**.",
        },
        {
          type: "tip",
          text: "Activa **Enséñame** y Hops te dibuja todo el camino, un punto que brilla donde llegará la pelota y una paleta fantasma donde debería estar la tuya. Después de unos cuantos peloteos empezarás a ver los rebotes tú solo. Las partidas con ayuda son práctica, así que no cuentan como victorias.",
        },
      ],
    },
    {
      heading: "4. Dale efecto para curvar la pelota",
      blocks: [
        {
          type: "p",
          text: "En el tenis de mesa de verdad, rozar la pelota al golpearla la hace girar, y ese giro hace que se desvíe y salga disparada al botar en la mesa. En el juego, mover la paleta de lado en el momento del golpe le da efecto lateral a la pelota: se curva al cruzar la mesa, y cuanto más rápido deslizas, más se curva.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 120,
            hop: 150,
            shot: { u: 0, swipe: 320 },
            maxWidth: 320,
          },
          alt: "Una línea de puntos sale del centro de la paleta verde lima y se va curvando hacia la derecha al cruzar la mesa, hasta llegar a la derecha de la paleta naranja.",
          caption:
            "Un golpe con el centro y un deslizamiento rápido a la derecha: la pelota sale recta y se va abriendo por el camino.",
        },
        {
          type: "ul",
          items: [
            "El efecto funciona mejor con un tiro que parece recto: tu rival se mueve hacia donde va la pelota, y la pelota se le escapa.",
            "Una pelota que choca con una banda pierde casi todo el efecto y se curva un poco hacia atrás.",
            "Cuando la pelota que te llega lleva efecto, no te pongas en su línea recta: recíbela donde la lleve la curva.",
          ],
        },
      ],
    },
    {
      heading: "5. Vuelve al centro",
      blocks: [
        {
          type: "p",
          text: "Después de cada golpe, desliza la paleta de vuelta hacia el centro de tu fondo. Desde el centro llegas a una pelota mandada a cualquiera de los dos lados; desde una esquina, un buen ángulo te gana el punto. Hops lo hace en todos los niveles, y por eso es tan difícil pillarlo con un simple tiro recto.",
        },
      ],
    },
    {
      heading: "6. Muévete antes cuando el peloteo se acelera",
      blocks: [
        {
          type: "p",
          text: "Cada golpe de un peloteo hace la pelota un poco más rápida, así que los peloteos largos son donde se ganan y se pierden la mayoría de los puntos. Empieza a moverte en cuanto tu rival toca la pelota, en lugar de esperar a ver adónde va. En el móvil bastan arrastres cortos: la paleta se mueve un poco más rápido que tu dedo, así que puedes cubrir la mesa sin barrer toda la pantalla.",
        },
        {
          type: "table",
          head: ["Nivel", "Cómo juega Hops"],
          rows: [
            [
              "Fácil",
              "Reacciona tarde y a menudo calcula mal la pelota: un buen sitio para aprender los ángulos.",
            ],
            [
              "Medio",
              "Un partido igualado: apunta un poco y de vez en cuando le da algo de efecto.",
            ],
            ["Difícil", "Reacciona rápido, apunta lejos de ti y desliza para dar efecto."],
          ],
        },
      ],
    },
    {
      heading: "7. Saca con intención",
      blocks: [
        {
          type: "p",
          text: "En tu saque, colócate lejos de la paleta de tu rival y muévete al sacar: el saque recoge un poco del movimiento de tu paleta como efecto. En un partido de verdad, un saque corto y bajo que bota cerca de la red es más difícil de atacar que uno fuerte y alto. En cualquier caso, piensa en el saque como el primer golpe del peloteo, no solo como la forma de empezarlo.",
        },
        {
          type: "p",
          text: "¿Te apetece un reto retro? Activa el **Aspecto clásico** para jugar en una pantalla arcade en blanco y negro, con paletas cuadradas y números grandes pixelados; la física es la misma. Y cuando estés listo, lleva tus ángulos a la red y juega con un amigo en tiempo real. Para las reglas y la puntuación, consulta [las reglas del ping pong](/es/guias/reglas-del-ping-pong/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 200,
            hop: 230,
            shot: { u: -0.7 },
            classic: true,
            maxWidth: 300,
          },
          alt: "La misma mesa en blanco y negro: paletas rectangulares blancas, una red discontinua y una línea de puntos que sale del borde izquierdo de la paleta de abajo y rebota en la pared izquierda.",
          caption: "El Aspecto clásico: el mismo juego en una pantalla arcade retro.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se mejora rápido al ping pong?",
      "Golpea con los bordes de la paleta para sacar ángulos, apunta lejos de tu rival y vuelve al centro después de cada golpe. Practicar contra un rival constante, como Hops en Fácil o Medio, crea estos hábitos enseguida.",
    ],
    [
      "¿Cómo se le da efecto a una pelota de ping pong?",
      "En el tenis de mesa de verdad, rozas la pelota con la paleta en lugar de golpearla de lleno. En el juego de GameLake mueves la paleta de lado en el momento del golpe; cuanto más rápido deslizas, más se curva la pelota.",
    ],
    [
      "¿Cómo se le gana a Hops en Difícil?",
      "Llega pronto a la pelota, mándala al lado contrario a su paleta con el borde de la tuya y usa los rebotes en las bandas y el efecto para que su primera intuición falle. Los peloteos largos se aceleran, así que muévete en cuanto él golpee.",
    ],
    [
      "¿Por qué la pelota va cada vez más rápido?",
      "Cada golpe de un peloteo le suma un poco de velocidad, hasta una velocidad máxima, así que los peloteos largos se complican. La velocidad vuelve a empezar con cada saque.",
    ],
    [
      "¿Cuentan las partidas con ayuda?",
      "No. Con Enséñame activado, Hops te muestra adónde ir y el juego va un poco más lento, así que esas partidas son práctica y no cuentan para tus victorias ni para la clasificación.",
    ],
  ],
  related: [
    "how-to-play-ping-pong",
    "ping-pong-vs-table-tennis",
    "brick-breaker-tips",
    "asteroid-game-tips",
  ],
};

export default article;
