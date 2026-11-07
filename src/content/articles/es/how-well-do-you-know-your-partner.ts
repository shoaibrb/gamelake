import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-well-do-you-know-your-partner",
  slug: "cuanto-conoces-a-tu-pareja-juego",
  game: "thisorthat",
  title: "¿Cuánto conoces a tu pareja? Un juego gratis para averiguarlo",
  seoTitle: "¿Cuánto conoces a tu pareja? Juego gratis | GameLake",
  description:
    "Descubre cuánto conoces a tu pareja con un juego gratis para dos: elijan, adivinen lo que elige el otro y vean su puntuación. Con 12 preguntas.",
  published: "2026-11-07",
  updated: "2026-11-07",
  answer:
    "Para saber **cuánto conoces a tu pareja**, háganse preguntas con dos respuestas y adivinen cuál elegirá el otro. En [Esto o Aquello de GameLake](/es/juegos/esto-o-aquello/) los dos eligen, los dos adivinan y al final obtienen una puntuación, sin cuenta y sin descargas. Se juega en un solo móvil o en línea, incluso a distancia.",
  sections: [
    {
      heading: "Cómo funciona el juego",
      blocks: [
        {
          type: "ol",
          items: [
            "Cada ronda muestra una pregunta con dos respuestas, por ejemplo **¿Dulce o salado?**",
            "Eliges la que **a ti** te gusta más. Tu elección queda en secreto.",
            "Después adivinas cuál eligió **tu pareja**.",
            "Las dos elecciones se descubren a la vez. Cada acierto es un punto para quien adivina.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "thisorthat", a: { pic: "candy", text: "Dulce" }, b: { pic: "pretzel", text: "Salado" }, chips: [["Tú: adivinaste"], ["Pareja: eligió"]], ring: ["b"], note: "Acertaste: +1" },
          alt: "Dos tarjetas de respuesta, Dulce y Salado. Salado está marcada porque tu pareja la eligió y tú la adivinaste.",
          caption: "Adivinaste Salado y tu pareja eligió Salado. Un punto para ti.",
        },
        {
          type: "p",
          text: "Ocho rondas llevan unos cinco minutos. Cada ronda también les dice si han elegido **lo mismo**, que es otra forma de puntuar.",
        },
      ],
    },
    {
      heading: "Qué significa tu puntuación",
      blocks: [
        {
          type: "table",
          head: ["Puntuación", "Qué dice"],
          rows: [
            ["Casi todo acertado", "Se terminan las frases el uno al otro. Sigan jugando: hay 100 preguntas y cada día hay una tanda nueva de **Los 5 de hoy**."],
            ["Más de la mitad", "Se conocen bien, y algunas respuestas les sorprendieron. Tema de sobra para la cena."],
            ["Menos de la mitad", "Queda mucho por descubrir, y eso es bueno. Elige la respuesta que más te sorprendió y pregunta por ella."],
          ],
          caption: "En este juego no se suspende: Hops siempre señala algo de lo que merece la pena hablar.",
        },
        {
          type: "tip",
          text: "No uses la puntuación para demostrar nada. El resultado más útil es un fallo, porque te enseña algo que no sabías.",
        },
      ],
    },
    {
      heading: "12 preguntas para probar",
      blocks: [
        {
          type: "p",
          text: "Una muestra de los cinco packs del juego (Del día a día, Noche de cita, Viajes, Comida y Sueños). La colección completa está en nuestra lista de [100 preguntas de Esto o Aquello](/es/guias/preguntas-esto-o-aquello/).",
        },
        {
          type: "ul",
          items: [
            "¿Té **o** café?",
            "¿Madrugar **o** trasnochar?",
            "¿Planearlo todo **o** dejarse llevar?",
            "¿Una nota escrita a mano **o** un mensaje de voz?",
            "¿Una fiesta sorpresa **o** una celebración tranquila?",
            "¿Cenar fuera **o** cocinar juntos?",
            "¿Mirar las estrellas **o** las luces de la ciudad?",
            "¿Una semana en la playa **o** una semana en una gran ciudad?",
            "¿Viajar en tren **o** viajar en avión?",
            "¿Pizza **o** hamburguesas?",
            "¿Dulce **o** salado?",
            "¿Poder volar **o** ser invisible?",
          ],
        },
      ],
    },
    {
      heading: "Jueguen juntos, estén donde estén",
      blocks: [
        {
          type: "p",
          text: "En el mismo sofá, elige **Mismo móvil** y pásenselo en cada ronda. Si están lejos, elige **En línea**, crea una mesa y mándale el enlace a tu pareja. En los dos casos también pueden probar **Los 5 de hoy**. Para más ideas, mira los [juegos para parejas](/es/juegos-para-parejas/) y los [juegos de cartas para parejas](/es/guias/juegos-de-cartas-para-parejas/).",
        },
      ],
    },
  ],
  faq: [
    ["¿Cómo puedo comprobar cuánto conozco a mi pareja?", "Háganse preguntas con dos respuestas y adivinen la elección del otro. Esto o Aquello de GameLake lo pone fácil: los dos eligen, los dos adivinan y al final ven una puntuación."],
    ["¿Hay un juego gratis de cuánto conoces a tu pareja?", "Sí. Esto o Aquello en GameLake es gratis, no necesita descargas ni cuenta y funciona en un solo móvil o en línea con un enlace."],
    ["¿Qué preguntas son buenas para saber cuánto conoces a tu pareja?", "Funcionan mejor las preguntas con dos respuestas muy parejas, como dulce o salado, tren o avión, planearlo todo o dejarse llevar, una fiesta sorpresa o una celebración tranquila."],
    ["¿Podemos jugar a distancia?", "Sí. Elige **En línea**, crea una mesa y manda el enlace. Cada jugador elige y adivina en su pantalla y las respuestas aparecen al mismo tiempo."],
    ["¿Qué es una buena puntuación?", "Cualquier puntuación está bien. Una alta significa que se conocen bien; una baja, que tienen mucho de qué hablar. El juego nunca llama derrota a un resultado."],
  ],
  related: ["this-or-that-questions", "this-or-that-questions-for-couples", "card-games-for-couples"],
};

export default article;
