import type { TranslatedArticle } from "../types";

/** One peak in the middle of a game: the 8♣ is already gone from the bottom row. */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "7s", "9s"]];

const article: TranslatedArticle = {
  source: "tripeaks-solitaire-strategy",
  slug: "estrategia-solitario-tripeaks",
  game: "tripeaks",
  title: "Estrategia para el Solitario TriPeaks: 7 consejos para rachas más largas",
  seoTitle: "Estrategia Solitario TriPeaks: 7 consejos | GameLake",
  description:
    "Gana más al TriPeaks: destapa primero las cartas boca abajo, planea la racha más larga, mueve los tres picos y piensa antes de sacar del mazo.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La mejor estrategia del TriPeaks es **dar la vuelta primero a las cartas boca abajo**: si dos cartas encajan en el montón, juega la que destapa una carta oculta, porque cada carta nueva es una nueva forma de seguir. Antes de cada jugada, **busca la racha más larga** que veas, mueve **los tres picos** y **piensa antes de sacar del mazo**, guardando cartas que sirvan de puente para la siguiente. Las rachas largas y las cartas de sobra en el mazo son además donde están los puntos.",
  sections: [
    {
      heading: "1. Destapa primero las cartas boca abajo",
      blocks: [
        {
          type: "p",
          text: "En el TriPeaks solo puedes planear con las cartas que ves, y 18 de las 28 empiezan boca abajo. Una jugada que **da la vuelta a una carta** te da información nueva y una nueva oportunidad de seguir; una jugada que no destapa nada solo gasta una carta. Si dos cartas encajan, la que destapa algo suele ser mejor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PEAK,
            stock: 15,
            waste: "8d",
            labels: ["Mazo", "Montón"],
            ring: ["7s"],
            warn: ["9s"],
          },
          alt: "Un pico de TriPeaks con el 8 de diamantes en el montón. En la fila de abajo, el 7 de picas está rodeado en verde lima y el 9 de picas en naranja. El 6 de diamantes, encima del 7, está oscurecido, todavía tapado por él.",
          caption: "El 7♠ y el 9♠ encajan los dos en el 8♦. Juega el 7♠: destapa la carta de encima (aquí el 6♦, que encaja a continuación). El 9♠ todavía no destapa nada.",
        },
        {
          type: "p",
          text: "En el dibujo las cartas oscuras se muestran para que puedas seguir el ejemplo; en el juego están boca abajo. El 6♦ se da la vuelta en cuanto sale el 7♠, y encaja enseguida sobre él. Si hubieras jugado el 9♠, la racha se habría cortado ahí.",
        },
      ],
    },
    {
      heading: "2. Busca la racha más larga que veas",
      blocks: [
        {
          type: "p",
          text: "Cada carta de una racha vale 10 más que la anterior, así que **una racha de 10 cartas da 550 puntos, mientras que dos rachas de 5 dan solo 300**. Antes de jugar, recorre todos los caminos entre las cartas boca arriba: 7, 8, 9, 10 es mejor que pararse en el 8, y una racha puede dar media vuelta (7, 8, 7, 6) siempre que eso lleve más lejos.",
        },
        {
          type: "tip",
          text: "Cuenta también las cartas que vas a destapar por el camino. Una racha que termina junto a una carta recién destapada a menudo aún no ha acabado.",
        },
      ],
    },
    {
      heading: "3. Mueve los tres picos",
      blocks: [
        {
          type: "p",
          text: "Es tentador despejar los picos de uno en uno, pero un pico que ignoras mantiene sus cartas boca abajo bloqueadas hasta el final, y pueden ser justo las que necesitas. Reparte tus jugadas para que se destapen cartas en **todos** los picos. Cuantas más cartas boca arriba haya en la disposición, más opciones tendrás con cada carta nueva del montón.",
        },
      ],
    },
    {
      heading: "4. Guarda tus cartas puente",
      blocks: [
        {
          type: "p",
          text: "A veces una carta encaja ahora, pero es la única carta boca arriba que encajará con la siguiente carta del mazo o que unirá dos grupos de cartas más tarde. Jugarla como última carta de una racha corta la desperdicia. Si una racha va a terminar de todos modos, piensa qué cartas boca arriba te gustaría conservar para después de la siguiente carta del mazo.",
        },
        {
          type: "p",
          text: "Por eso **Enséñame** a veces dice que una carta encaja pero que jugarla ahora lleva a un callejón sin salida: sacar primero la guarda para más tarde.",
        },
      ],
    },
    {
      heading: "5. Piensa antes de sacar del mazo",
      blocks: [
        {
          type: "p",
          text: "El mazo se recorre una sola vez, y cada carta que sacas corta tu racha. Antes de tocarlo:",
        },
        {
          type: "ol",
          items: [
            "Revisa **todas** las cartas libres de los tres picos. Es fácil pasar por alto una carta en el extremo derecho.",
            "Pregúntate qué necesitas: ¿qué valores empezarían una racha larga entre las cartas que ves?",
            "Recuerda que cada valor tiene cuatro cartas. Si ya han salido tres jotas, no cuentes con la última para rescatar un 10 y una reina sueltos.",
            "Saca cuando nada ayude. Cada carta que queda en el mazo al ganar vale 25 puntos, así que terminar pronto compensa.",
          ],
        },
      ],
    },
    {
      heading: "6. Cuidado con los reyes y los ases en Difícil",
      blocks: [
        {
          type: "p",
          text: "En Fácil, Medio y el Diario, el rey y el as son vecinos, así que las rachas pueden dar la vuelta de la reina al rey, al as y al 2. En **Difícil** no lo son: sobre un as solo va un 2 y sobre un rey solo una reina, así que son callejones sin salida naturales. Destapa pronto las cartas que los rodean e intenta jugarlos al final de una racha y no en mitad.",
        },
      ],
    },
    {
      heading: "7. Aprende con Deshacer y Enséñame",
      blocks: [
        {
          type: "p",
          text: "Todos los repartos de GameLake están comprobados por un solucionador, así que siempre se pueden ganar. Si te quedas sin movimientos, **deshaz** hasta la última gran decisión y prueba la otra carta, o pulsa **Repetir esta mano**. **Enséñame** muestra una jugada que mantiene el reparto ganable y explica por qué, sin desvelar cartas boca abajo. Juega unas cuantas manos con su ayuda y empezarás a ver los mismos patrones tú solo.",
        },
        {
          type: "p",
          text: "¿Eres nuevo? Empieza por [cómo jugar al Solitario TriPeaks](/es/guias/como-jugar-solitario-tripeaks/). La misma forma de planear sirve en el [Solitario Golf](/es/guias/estrategia-solitario-golf/) y en el [solitario Pirámide](/es/guias/estrategia-solitario-piramide/), y nuestros [consejos para ganar al solitario](/es/guias/como-ganar-solitario/) tratan el juego clásico. Luego [juega al Solitario TriPeaks](/es/juegos/solitario-tripeaks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia para el TriPeaks?",
      "Destapa primero las cartas boca abajo, busca la racha más larga antes de jugar, mueve los tres picos y revisa todas las cartas boca arriba antes de sacar del mazo.",
    ],
    [
      "¿Qué carta juego si encajan dos?",
      "Normalmente la que da la vuelta a una carta boca abajo. Si ninguna lo hace, juega la que empieza la racha más larga que veas y guarda la otra como puente para después.",
    ],
    [
      "¿Cómo se consigue una puntuación alta en el TriPeaks?",
      "Con rachas largas: cada carta de una racha vale 10 más que la anterior, así que una racha de 10 vale 550. Despeja las cimas para las bonificaciones, gana con cartas de sobra en el mazo (25 cada una) y termina rápido en un nivel más difícil.",
    ],
    [
      "¿Conviene sacar del mazo pronto?",
      "Solo cuando no encaja nada útil. Cada carta que sacas corta tu racha, y cada carta del mazo que no necesitas suma puntos al ganar.",
    ],
    [
      "¿El TriPeaks es de suerte o de habilidad?",
      "De las dos. Las cartas ocultas y el orden del mazo son suerte, pero qué carta juegas y cuándo sacas del mazo es habilidad. Todos los repartos de GameLake se pueden ganar con las jugadas adecuadas.",
    ],
  ],
  related: ["how-to-play-tripeaks-solitaire", "golf-solitaire-strategy", "pyramid-solitaire-strategy", "how-to-win-solitaire"],
};

export default article;
