import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinochle",
  slug: "como-jugar-pinochle",
  game: "pinochle",
  title: "Cómo jugar al Pinochle: reglas para principiantes",
  seoTitle: "Cómo jugar al Pinochle: reglas | GameLake",
  description: "Aprende el Pinochle por parejas: la baraja de 48 cartas, la subasta, el triunfo, los cantos, las reglas de las bazas, los puntos y la cuenta, paso a paso.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jugar al Pinochle (por parejas, 4 jugadores), reparte la **baraja de 48 cartas** (dos de cada 9, J, Q, K, 10 y A en cada palo), 12 cartas a cada uno. Los jugadores **pujan** lo que hará su equipo; quien puja más alto **elige el triunfo**, todos enseñan sus **cantos** (combinaciones que puntúan) y luego se juegan 12 **bazas**, en las que cada **as, diez y rey ganado vale 10**. El equipo que ganó la subasta debe llegar a su puja o la pierde. Gana el primer equipo que llega a 1.500.",
  sections: [
    {
      heading: "Jugadores, equipos y baraja",
      blocks: [
        {
          type: "ul",
          items: [
            "Cuatro jugadores en dos equipos; los compañeros se sientan enfrente.",
            "48 cartas: dos copias de 9, J, Q, K, 10 y A de cada palo.",
            "Orden dentro de un palo, de mayor a menor: **A, 10, K, Q, J, 9**. Ojo: el 10 está por encima del rey.",
            "De dos cartas iguales, gana la baza la que se jugó primero.",
          ],
        },
        { type: "p", text: "[Juega al Pinochle online](/es/juegos/pinochle/) con Shelly de compañera contra Hops y Pip." },
      ],
    },
    {
      heading: "1. La subasta",
      blocks: [{ type: "p", text: "Empezando a la izquierda del que reparte, los jugadores pujan cuántos puntos hará su equipo (cantos más bazas). El mínimo suele ser **250**, y se sube de 10 en 10. Quien pasa ya no vuelve a pujar. El último que queda gana la subasta y elige el triunfo." }],
    },
    {
      heading: "2. Los cantos",
      blocks: [
        { type: "p", text: "Todos bajan sus cantos: combinaciones que puntúan para el equipo." },
        {
          type: "table",
          head: ["Canto", "Cartas", "Puntos"],
          rows: [
            ["Escalera", "A, 10, K, Q, J de triunfo", "150"],
            ["Matrimonio real", "K, Q de triunfo", "40"],
            ["Matrimonio", "K, Q de otro palo", "20"],
            ["Pinochle", "Q♠ y J♦", "40"],
            ["Dix", "9 de triunfo", "10"],
            ["Cuatro ases", "Un as de cada palo", "100"],
            ["Cuatro reyes", "Un rey de cada palo", "80"],
            ["Cuatro damas", "Una dama de cada palo", "60"],
            ["Cuatro jotas", "Una jota de cada palo", "40"],
          ],
          caption: "Los valores habituales en EE. UU. Los cantos dobles valen mucho más (una doble escalera son 1.500).",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["Q♠", "J♦"] }] },
          alt: "La dama de picas y la jota de diamantes, una al lado de la otra.",
          caption: "Un pinochle: Q♠ con J♦, vale 40.",
        },
      ],
    },
    {
      heading: "3. Jugar las bazas",
      blocks: [
        {
          type: "ol",
          items: [
            "Quien ganó la subasta sale en la primera baza; quien gana cada baza sale en la siguiente.",
            "Hay que **seguir el palo** y, si puedes, jugar una carta que **supere** a la mejor jugada hasta el momento.",
            "Si no puedes seguir el palo, tienes que **fallar con triunfo**, superando cualquier triunfo ya jugado si puedes.",
            "Solo si no puedes ni seguir ni fallar puedes echar cualquier carta.",
          ],
        },
      ],
    },
    {
      heading: "4. La cuenta de la mano",
      blocks: [
        { type: "p", text: "Cada equipo suma **10 por cada as, diez y rey** que ganó, más 10 por la última baza (250 en total). Un equipo solo conserva sus cantos si ganó al menos una baza. Si los cantos más las bazas del equipo que ganó la subasta llegan a la puja, se lo anota todo; si no, **pierde la puja** (resta la puja) y no suma nada más en esa mano. El otro equipo siempre se anota lo que hizo." },
        { type: "p", text: "En [puntuación y cantos del Pinochle](/es/guias/puntuacion-y-cantos-pinochle/) tienes ejemplos resueltos." },
      ],
    },
  ],
  faq: [
    ["¿Cuántas cartas tiene una baraja de Pinochle?", "48: dos copias de 9, J, Q, K, 10 y A en cada uno de los cuatro palos."],
    ["¿El 10 gana al rey en el Pinochle?", "Sí. Dentro de un palo el orden es A, 10, K, Q, J, 9."],
    ["¿Cuál es la puja mínima?", "Normalmente 250 en el Pinochle por parejas; si todos los demás pasan, el que reparte tiene que quedársela a 250."],
    ["¿Cuántos puntos hacen falta para ganar?", "1.500 es lo más habitual; GameLake también ofrece una partida más corta a 1.000."],
  ],
  related: ["pinochle-scoring-and-meld", "pinochle-bidding-strategy", "how-to-play-spades"],
};

export default article;
