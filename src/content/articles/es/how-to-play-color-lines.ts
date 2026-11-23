import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "como-jugar-lineas-de-colores",
  game: "colorlines",
  title: "Cómo jugar a Líneas de Colores: reglas y consejos",
  seoTitle: "Cómo jugar a Líneas de Colores | GameLake",
  description: "Cómo se juega a Líneas de Colores (Color Lines): mover bolas por caminos libres, juntar cinco de un color, las tres bolas nuevas, los puntos y el reto.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "En Líneas de Colores mueves **una bola por turno** a cualquier casilla libre a la que llegue por **casillas vacías** (arriba, abajo, a la izquierda o a la derecha). Junta **cinco o más de un color** en una fila, una columna o una diagonal y **desaparecen y suman puntos**. Un movimiento que no forma línea deja entrar **tres bolas nuevas**, y la partida acaba cuando el tablero de 9 × 9 está **lleno**.",
  sections: [
    {
      "heading": "El tablero y las bolas",
      "blocks": [
        {
          "type": "p",
          "text": "Se juega en un tablero de 9 × 9 casillas con unas cuantas bolas de cristal repartidas. Otras tres esperan en la fila de Siguientes: siempre sabes qué colores entran después de tu movimiento. Fácil juega con cinco colores, Normal con seis y Difícil con siete; con menos colores es más fácil completar líneas."
        },
        {
          "type": "ul",
          "items": [
            "Toca una bola para levantarla y luego una casilla vacía. La bola rueda hasta allí por el camino más corto.",
            "Solo se mueve si **un camino de casillas vacías** une las dos. Las bolas nunca saltan sobre otras ni se mueven en diagonal.",
            "[Juega a Líneas de Colores](/es/juegos/lineas-de-colores/) gratis y sin descargas."
          ]
        }
      ]
    },
    {
      "heading": "Hacer líneas y sumar puntos",
      "blocks": [
        {
          "type": "p",
          "text": "Cinco o más bolas de un color en línea recta desaparecen a la vez: en horizontal, en vertical o en cualquiera de las dos diagonales. Un movimiento que hace línea no trae bolas nuevas, así que una buena racha de líneas mantiene el tablero despejado."
        },
        {
          "type": "ul",
          "items": [
            "Cinco bolas: **10 puntos**. Seis: 12. Siete: 16. Ocho: 22. Nueve: 30.",
            "Una **cruz** (dos líneas que pasan por la misma bola) quita todas las bolas de ambas y cuenta como una gran jugada.",
            "Si las bolas nuevas caen formando una línea de cinco, también desaparece y cuenta para ti."
          ]
        }
      ]
    },
    {
      "heading": "Consejos",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Deja libre el centro.** Una bola en el centro llega a casi todas partes; las bolas amontonadas en las esquinas se atascan.",
            "**Construye varias líneas a la vez.** Dos o tres líneas a las que les falten una o dos bolas dan a las bolas nuevas buenas opciones de ayudarte.",
            "**Mira la fila de Siguientes.** Si llega un color que estás juntando, deja sitio para él junto a tu línea.",
            "**No te cierres el paso.** Antes de mover, comprueba que las bolas que necesitarás después aún pueden salir.",
            "**Pregunta a Hops.** Toca su cara para ver un buen movimiento (la partida pasa a ser práctica y no entra en las clasificaciones)."
          ]
        }
      ]
    },
    {
      "heading": "El tablero del día y el reto",
      "blocks": [
        {
          "type": "p",
          "text": "El tablero del día es igual para todos cada día, en nivel Normal, y tienes un solo intento. En el reto, tú y un amigo tenéis la misma semilla, así que las mismas bolas llegan a los mismos sitios. Cada uno juega 75 movimientos y gana la puntuación más alta. Envía el enlace o usa la partida rápida."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["¿Una bola puede moverse en diagonal?", "No. Una bola se mueve por casillas vacías hacia arriba, abajo, izquierda o derecha. Las líneas que desaparecen sí pueden ser diagonales."], ["¿Las bolas nuevas se colocan para ponértelo difícil?", "No. Las bolas nuevas caen en casillas vacías al azar según la semilla de la partida. Nunca miran cómo juegas."], ["¿Líneas de Colores es gratis?", "Sí. Es gratis en el móvil y en el ordenador, sin cuenta y sin descargas."], ["¿Qué es una buena puntuación?", "En Normal, unos cientos de puntos es una buena partida; supera los 700 para tres estrellas. Fácil y Difícil tienen sus propias marcas."]],
};

export default article;
