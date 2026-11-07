import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dots-and-boxes",
  slug: "como-jugar-timbiriche",
  game: "dotsandboxes",
  title: "Cómo jugar al Timbiriche: reglas para principiantes",
  seoTitle: "Cómo jugar al Timbiriche: reglas | GameLake",
  description: "Reglas del Timbiriche, el juego de puntos y cuadros: trazar líneas, cerrar cuadros, el turno extra, cómo se gana y primeros consejos.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "En el Timbiriche, los jugadores **trazan por turnos una línea entre dos puntos vecinos**, en horizontal o en vertical. **Quien traza el cuarto lado de un cuadro se lo queda y vuelve a jugar.** Cuando ya no quedan cuadros, **gana quien tenga más**. La regla de oro para empezar: **nunca traces el tercer lado de un cuadro**, porque el siguiente jugador se lo lleva.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [{ type: "p", text: "Papel y dos bolígrafos de colores distintos, o [juega al Timbiriche online](/es/juegos/timbiriche/). Dibuja una cuadrícula de puntos: **4 × 4 puntos** dan una partida rápida de 9 cuadros, y **6 × 6 puntos**, una partida clásica de 25. Lo normal es jugar dos, pero también pueden jugar 3 o 4." }],
    },
    {
      heading: "Las reglas",
      blocks: [
        {
          type: "ol",
          items: [
            "Decidid quién empieza.",
            "En tu turno, traza **una línea recta** que una dos puntos vecinos, en horizontal o en vertical (nunca en diagonal).",
            "Si tu línea **cierra un cuadro** (su cuarto lado), pon tu inicial dentro o coloréalo, y **vuelve a jugar**. Si cierras dos cuadros con una línea, te llevas los dos.",
            "Si tu línea no cierra ningún cuadro, se acaba tu turno.",
            "Cuando todos los cuadros tienen dueño, se cuentan. **Gana quien tenga más**; si hay los mismos, es empate.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 3, h: ["-..", "-.-", "...", "..-"], v: ["|g..", "...|", "|..."] },
          alt: "Una cuadrícula de 3 por 3 cuadros. El cuadro de arriba a la izquierda tiene trazados los lados de arriba, izquierdo y de abajo; su lado derecho está marcado en lima como la línea que hay que trazar. Hay otras líneas sueltas por el tablero.",
          caption: "El cuadro de arriba a la izquierda tiene tres lados. Traza el cuarto (lima) para quedártelo y vuelve a jugar.",
        },
      ],
    },
    {
      heading: "Tus primeros consejos de estrategia",
      blocks: [
        {
          type: "ul",
          items: [
            "**No traces el tercer lado de un cuadro.** Es un regalo: el siguiente jugador lo cierra y vuelve a jugar.",
            "**Al principio, traza líneas que no toquen cuadros de tres lados.** Son las jugadas seguras; aprovéchalas mientras duren.",
            "**Al final, cada línea regala algo.** Entonces regala el grupo de cuadros **más pequeño** que puedas.",
            "**Fíjate en las cadenas:** filas de cuadros en las que cerrar uno te deja cerrar el siguiente. Quien controla las cadenas largas suele ganar.",
          ],
        },
        { type: "p", text: "Las cadenas, el doble cruce y la regla de la cadena larga se explican en [cómo ganar al Timbiriche](/es/guias/como-ganar-timbiriche/)." },
        { type: "tip", text: "En el [Timbiriche de GameLake](/es/juegos/timbiriche/) puedes elegir una cuadrícula de 3×3, 5×5 o 7×7, jugar contra Hops en tres niveles o con amigos en línea, y pulsar Enséñame para ver una buena línea con su motivo." },
      ],
    },
  ],
  faq: [
    ["¿Cómo se juega al Timbiriche?", "Por turnos, cada jugador traza una línea entre dos puntos vecinos. Quien completa el cuarto lado de un cuadro se lo queda y vuelve a jugar. Cuando no quedan cuadros, gana quien tenga más."],
    ["¿Se vuelve a jugar después de cerrar un cuadro?", "Sí. Cada vez que tu línea cierra un cuadro, tienes que trazar otra línea. Así un jugador puede llevarse una cadena entera de cuadros seguidos."],
    ["¿Se pueden trazar líneas en diagonal en el Timbiriche?", "No. Las líneas solo unen puntos vecinos en horizontal o en vertical."],
    ["¿Cuántos puntos debe tener la cuadrícula del Timbiriche?", "Para una partida rápida, 4 × 4 puntos (9 cuadros). Para una clásica, 6 × 6 puntos (25 cuadros). Las cuadrículas más grandes dan partidas más largas y estratégicas."],
    ["¿Quién empieza en el Timbiriche?", "Cualquiera; túrnense para empezar en cada partida nueva. En la mayoría de cuadrículas, el segundo jugador no tiene una gran desventaja."],
    ["¿Qué otros nombres tiene el Timbiriche?", "También se le llama juego de los puntos, puntos y cajas o cuadritos. En inglés se llama Dots and Boxes, en francés Pipopipette y en alemán Käsekästchen."],
  ],
  related: ["how-to-win-dots-and-boxes", "how-to-win-tic-tac-toe", "how-to-play-nine-mens-morris"],
};

export default article;
