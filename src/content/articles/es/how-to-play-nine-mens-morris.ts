import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-nine-mens-morris",
  slug: "como-jugar-al-molino",
  game: "morris",
  title: "Cómo jugar al Juego del Molino: reglas y tablero",
  seoTitle: "Cómo jugar al Juego del Molino: reglas | GameLake",
  description: "Reglas del Juego del Molino para principiantes: el tablero, colocar y mover fichas, los molinos, quitar fichas, volar con tres y cómo ganar.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "En el Juego del Molino cada jugador tiene **9 fichas**. Primero las **colocáis** por turnos en los 24 puntos del tablero y después las **deslizáis** por las líneas hasta un punto vecino libre. Tres fichas tuyas en línea forman un **molino**, que te deja **quitar una ficha a tu rival**. Ganas cuando a tu rival le quedan **dos fichas** o **no puede mover**.",
  sections: [
    {
      heading: "El tablero",
      blocks: [
        { type: "p", text: "El tablero son tres cuadrados uno dentro de otro, unidos por cuatro líneas que pasan por el centro de sus lados: **24 puntos** donde van las fichas. Los puntos del centro de los lados tienen hasta cuatro vecinos; las esquinas, solo dos." },
        {
          type: "ul",
          items: [
            "Dos jugadores: Blancas y Negras, 9 fichas cada uno.",
            "Empiezan las blancas.",
            "[Juega al Juego del Molino online](/es/juegos/juego-del-molino/) contra Hops o contra un amigo.",
          ],
        },
      ],
    },
    {
      heading: "Fase 1: colocar",
      blocks: [{ type: "p", text: "Por turnos, poned una ficha en cualquier punto libre hasta que las 18 estén en el tablero. Ya durante la colocación, tres en línea forman un molino." }],
    },
    {
      heading: "Fase 2: mover",
      blocks: [{ type: "p", text: "Ahora, por turnos, desliza una de tus fichas por una línea hasta un **punto vecino libre**. No se puede saltar por encima de fichas. Si en tu turno no tienes ningún movimiento posible, pierdes." }],
    },
    {
      heading: "Molinos y quitar fichas",
      blocks: [
        {
          type: "ul",
          items: [
            "Un **molino** son tres fichas tuyas en línea sobre una misma línea (horizontal o vertical, nunca en diagonal).",
            "Cuando **cierras** un molino, quitas del tablero una ficha de tu rival.",
            "No puedes quitar una ficha que esté **en un molino**, salvo que todas sus fichas estén en molinos.",
            "Abrir un molino y volver a cerrarlo en una jugada posterior cuenta como molino nuevo.",
          ],
        },
      ],
    },
    {
      heading: "Volar",
      blocks: [{ type: "p", text: "Cuando a un jugador le quedan **tres fichas**, puede **volar**: llevar una ficha a cualquier punto libre, no solo a uno vecino. Volar hace que el final sea mucho más difícil de ganar, así que es habitual jugar sin esta regla (GameLake tiene el interruptor Sin volar)." }],
    },
    {
      heading: "Cómo termina la partida",
      blocks: [
        {
          type: "table",
          head: ["Final", "Resultado"],
          rows: [
            ["Al rival le quedan 2 fichas", "Ganas"],
            ["El rival no tiene movimientos", "Ganas"],
            ["La misma posición tres veces", "Tablas"],
            ["50 jugadas sin molino", "Tablas"],
          ],
        },
      ],
    },
  ],
  faq: [
    ["¿Cuántas fichas tiene cada jugador?", "Nueve, de ahí su nombre en inglés (Nine Men's Morris). El Molino de doce usa doce fichas en un tablero con diagonales."],
    ["¿Se puede quitar una ficha que está en un molino?", "Solo si todas las fichas de tu rival están en molinos."],
    ["¿Qué es volar en el Juego del Molino?", "Con solo tres fichas, un jugador puede mover una ficha a cualquier punto libre. Muchos jugadores desactivan esta regla."],
    ["¿Quién empieza?", "Las blancas. En GameLake juegas con blancas contra Hops; online los colores se cambian en cada partida."],
  ],
  related: ["nine-mens-morris-strategy", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
