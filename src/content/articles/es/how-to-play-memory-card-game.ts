import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-memory-card-game",
  slug: "como-jugar-memorama",
  game: "memory",
  title: "Cómo jugar al memorama (juego de memoria con parejas)",
  seoTitle: "Cómo jugar al memorama: reglas | GameLake",
  description: "Reglas del memorama, el juego de memoria con parejas: colocar las cartas, voltear dos cada vez, quedarse las parejas, jugar solo o en grupo y cómo se gana.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jugar al memorama, **coloca todas las cartas boca abajo** en filas. En tu turno, **voltea dos cartas**. Si **son iguales, te quedas la pareja y vuelves a jugar**; si no, las vuelves a poner boca abajo y le toca al siguiente. **Recuerda dónde estaba cada dibujo.** Cuando se han encontrado todas las parejas, **gana quien tenga más**, o, si juegas solo, intenta terminar en el menor número de turnos posible.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [{ type: "p", text: "Un juego de cartas con dibujos por parejas (o una baraja normal, emparejando por número y color) y una mesa. A los niños pequeños les va bien con **6 a 10 parejas**; los adultos pueden con 18 parejas o más. También se le llama **juego de memoria**, parejas o, en inglés, Concentration. [Juega al memorama online](/es/juegos/juego-de-memoria/) y las cartas se barajan y se colocan solas." }],
    },
    {
      heading: "Las reglas",
      blocks: [
        {
          type: "ol",
          items: [
            "Baraja las cartas y colócalas **boca abajo** en filas.",
            "Empieza el jugador más pequeño (una regla de casa muy habitual).",
            "Voltea **dos cartas cualesquiera**, una después de otra, para que todos las vean.",
            "**¿Son pareja?** Quédatela y **voltea otras dos**.",
            "**¿No lo son?** Vuelve a ponerlas boca abajo en el mismo sitio. Se acaba tu turno.",
            "Seguid hasta encontrar todas las parejas. **Gana quien tenga más.**",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "memory", cells: [["?", "17", "?", "-"], ["0", "?", "?", "-"], ["?", "?", "17", "?"]], ring: ["0,1", "2,2"] },
          alt: "Un tablero de memorama de 12 huecos. Dos cartas de búho están boca arriba y marcadas en lima como pareja, una carta de mariquita está boca arriba, dos huecos están vacíos porque ya se llevaron una pareja y el resto de cartas están boca abajo.",
          caption: "Dos búhos: ¡pareja! Quédatelos y voltea otras dos. La gemela de la mariquita sigue escondida.",
        },
      ],
    },
    {
      heading: "Jugar solo",
      blocks: [{ type: "p", text: "El memorama en solitario es un gran juego para la mente. Cuenta tus **turnos** (dos cartas cada uno) e intenta superar tu récord. Con 12 parejas, terminar en menos de 20 turnos es muy bueno. No se puede hacer en menos turnos que parejas hay, y eso solo pasa con muchísima suerte." }],
    },
    {
      heading: "Variantes fáciles",
      blocks: [
        {
          type: "ul",
          items: [
            "**Para los más pequeños:** juega con 6 parejas, haz rondas de práctica boca arriba o deja que vean cada carta un momento más.",
            "**Para adultos:** usa 18 parejas o más, o empareja cartas de baraja solo por número.",
            "**Por equipos:** dos equipos juegan por turnos; cualquiera del equipo puede ayudar a recordar.",
            "**Reto diario:** en GameLake el tablero del día es el mismo para todos, así que puedes comparar turnos con tus amigos.",
          ],
        },
        { type: "tip", text: "En el [Juego de Memoria de GameLake](/es/juegos/juego-de-memoria/) puedes elegir de 6 a 18 parejas, jugar Solo para ganar estrellas, enfrentarte a Hops o jugar con amigos en línea. ¿Quieres mejorar? Lee nuestros [trucos para el memorama](/es/guias/trucos-memorama/)." },
      ],
    },
  ],
  faq: [
    ["¿Cómo se juega al memorama?", "Se colocan todas las cartas boca abajo. Por turnos, cada jugador voltea dos cartas. Si son iguales se las queda y vuelve a jugar; si no, las vuelve a tapar. Cuando se encuentran todas las parejas, gana quien tenga más."],
    ["¿Se vuelve a jugar si encuentras una pareja?", "Sí, en casi todas las reglas una pareja te da otro turno. Por eso compensa recordar las cartas desde el principio."],
    ["¿Cuántas cartas hacen falta para un memorama?", "Cualquier número par, por parejas. De 12 a 24 cartas (6 a 12 parejas) va bien para niños pequeños; 36 cartas (18 parejas) son un buen reto para adultos."],
    ["¿Qué otros nombres tiene el memorama?", "Juego de memoria, parejas, Concentration en inglés, Pexeso en Chequia y Shinkei-suijaku en Japón. Las reglas son las mismas."],
    ["¿Se puede jugar al memorama con una baraja normal?", "Sí. Empareja cartas del mismo número y color (dos sietes rojos, dos reinas negras). Una baraja completa da 26 parejas, así que usa solo una parte para una partida más corta."],
  ],
  related: ["memory-game-tips", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
