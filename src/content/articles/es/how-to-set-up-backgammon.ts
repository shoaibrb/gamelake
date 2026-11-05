import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "como-colocar-fichas-backgammon",
  game: "backgammon",
  title: "Cómo colocar las fichas del backgammon",
  seoTitle: "Cómo colocar las fichas del backgammon | GameLake",
  description:
    "Cómo colocar el backgammon en cuatro pasos: 2 fichas en la punta 24, 5 en la 13, 3 en la 8 y 5 en la 6, con un dibujo y un truco para recordarlo.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para colocar el backgammon, cada jugador pone sus **15 fichas** así, contando las puntas desde su propio lado: **2 en la punta 24, 5 en la punta 13, 3 en la punta 8 y 5 en la punta 6**. Las fichas de tu rival son el reflejo de las tuyas. Tu **casa** (puntas 1 a 6) queda a tu derecha si mueves en sentido antihorario, y los dos colores avanzan en direcciones opuestas.",
  sections: [
    {
      heading: "La posición inicial de un vistazo",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Un tablero de backgammon listo para empezar. Tus fichas verdes están en cuatro puntas marcadas en verde lima: 2 en la punta 24, 5 en la punta 13, 3 en la punta 8 y 5 en la punta 6. Las fichas marrones de Hops las reflejan en las puntas 1, 12, 17 y 19.",
          caption: "Verde (tú): 2 en la 24, 5 en la 13, 3 en la 8, 5 en la 6. El marrón es su reflejo.",
        },
        {
          type: "table",
          head: ["Punta (desde tu lado)", "Tus fichas", "Nombre"],
          rows: [
            ["24", "2", "Fichas de atrás (corredoras), al fondo de la casa de tu rival"],
            ["13", "5", "El medio tablero, en el campo exterior de tu rival"],
            ["8", "3", "En tu campo exterior, junto a la barra"],
            ["6", "5", "En tu casa"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 fichas.",
        },
      ],
    },
    {
      heading: "Colocar las fichas paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "**Siéntate frente a tu rival** con el tablero en medio. Decide hacia dónde vas a mover: lo habitual es tener tu casa a la derecha.",
            "**Numera las puntas** mentalmente de la 1 (tu esquina derecha, la más cercana) a la 24 (tu esquina derecha, la más lejana), dando la vuelta al tablero.",
            "**Pon 5 fichas en tu punta 6**, la sexta punta desde tu esquina, junto a la barra.",
            "**Pon 3 fichas en tu punta 8**, justo al otro lado de la barra.",
            "**Pon 5 fichas en tu punta 13**, en el extremo lejano del tablero a tu izquierda.",
            "**Pon 2 fichas en tu punta 24**, en la esquina lejana a tu derecha.",
            "Tu rival hace lo mismo desde su lado. Comprueba que cada uno de tus montones queda **justo enfrente** de uno de los suyos.",
          ],
        },
      ],
    },
    {
      heading: "Un truco para recordarlo: 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Lee los montones desde la esquina lejana hasta tu casa: **2, 5, 3, 5** en las puntas **24, 13, 8, 6**. Otra forma de verlo: la mitad del tablero más cercana a ti tiene **8** de tus fichas (5 y 3, a cada lado de la barra), y la mitad lejana tiene **7** (5 y 2). La mayoría lo recuerda después de colocarlo una o dos veces.",
        },
        {
          type: "tip",
          text: "Comprobación rápida: en un tablero bien colocado, cada uno de tus montones está justo enfrente de uno de tu rival, y los dos montones de 5 de cada jugador están en lados distintos del tablero.",
        },
      ],
    },
    {
      heading: "¿Hacia dónde se mueven las fichas?",
      blocks: [
        {
          type: "p",
          text: "Mueves tus fichas desde tu punta 24 hasta tu punta 1, dando la vuelta al tablero en forma de herradura, y luego las sacas. Tu rival se mueve en sentido contrario. Tu casa puede estar a la derecha o a la izquierda, siempre que los dos jugadores sean un reflejo el uno del otro; en GameLake tu casa está siempre abajo a la derecha.",
        },
      ],
    },
    {
      heading: "Errores frecuentes al colocar las fichas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cambiar el 3 y el 5** cerca de tu casa: son 5 en la punta 6 y 3 en la punta 8.",
            "**Poner los montones de 5 de los dos jugadores en la misma punta**: los montones quedan enfrentados a través del tablero, nunca comparten punta.",
            "**Dirección equivocada**: si tus 2 fichas de atrás están en *tu* casa, el tablero está colocado para la otra dirección.",
          ],
        },
        {
          type: "p",
          text: "En [Backgammon en GameLake](/es/juegos/backgammon/) el tablero se coloca solo, así que puedes empezar a jugar enseguida. Para las reglas, lee [cómo jugar al backgammon](/es/guias/como-jugar-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas fichas van en cada punta en el backgammon?",
      "2 en la punta 24, 5 en la punta 13, 3 en la punta 8 y 5 en la punta 6, contadas desde tu propio lado: 15 en total.",
    ],
    [
      "¿Dónde va la casa en el backgammon?",
      "Normalmente a tu derecha, en tu lado. Puede ir a la izquierda si los dos jugadores la reflejan; lo importante es que te mueves hacia ella.",
    ],
    [
      "¿Los dos jugadores colocan las fichas igual?",
      "Sí, cada uno desde su lado, así que las dos posiciones son un reflejo y cada montón queda frente a uno del rival.",
    ],
    [
      "¿Cómo se recuerda la posición inicial del backgammon?",
      "2-5-3-5 en las puntas 24, 13, 8 y 6, leyendo desde la esquina lejana hacia tu casa.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
