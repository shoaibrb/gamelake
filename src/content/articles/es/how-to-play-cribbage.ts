import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-cribbage",
  slug: "como-jugar-cribbage",
  game: "cribbage",
  title: "Cómo jugar al cribbage: reglas para principiantes",
  seoTitle: "Cómo jugar al cribbage: reglas | GameLake",
  description: "Reglas del cribbage explicadas fácil: el reparto y la cuna, la carta de corte, la jugada hasta 31, el recuento de las manos y la carrera hasta 121.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jugar al cribbage, cada jugador recibe **6 cartas y echa 2 a la cuna**, una mano extra para quien reparte. Se descubre una **carta de corte** y luego se juegan cartas por turnos, sumando puntos por **quinces, parejas, escaleras y 31** sin que la cuenta pase de 31. Al final se **cuenta cada mano, y después la cuna, con la carta de corte**. Los puntos mueven clavijas por un tablero y **gana quien llega primero a 121**.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [
        { type: "p", text: "Una baraja francesa de 52 cartas, un tablero de cribbage con clavijas y dos jugadores. El as vale 1, las cartas numéricas valen su número y la J, la Q y la K valen 10. [Juega al cribbage online](/es/juegos/cribbage/) y el reparto, el recuento y las clavijas se hacen solos." },
        {
          type: "ul",
          items: [
            "**Objetivo:** ser el primero en llegar a 121 puntos.",
            "**Valor de las cartas** para sumar: A = 1, del 2 al 10 = su número, J, Q, K = 10.",
            "**Orden para las escaleras:** A, 2, 3 … 10, J, Q, K. El as siempre es bajo, así que Q-K-A no es escalera.",
          ],
        },
      ],
    },
    {
      heading: "1. El reparto y la cuna",
      blocks: [
        { type: "p", text: "Se corta para ver quién reparte primero; reparte la carta más baja. El repartidor da **seis cartas a cada uno**, de una en una. Luego cada jugador elige **dos cartas para echar boca abajo a la cuna**. La cuna es del repartidor y se cuenta al final de la mano, así que quien reparte echa cartas que puntúan juntas y el otro echa cartas que no. El reparto se alterna en cada mano." },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["6♣"] }, { up: ["7♦"] }, { up: ["J♠"] }, { up: ["K♥"] }, { up: ["2♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "Quédate las cuatro marcadas; la K y el 2 van a la cuna." },
          alt: "Seis cartas: 5 de corazones, 6 de tréboles, 7 de diamantes, J de picas, K de corazones y 2 de tréboles. Las cuatro primeras están marcadas en lima como las que te quedas; la K y el 2, en naranja, son el descarte.",
          caption: "Una primera decisión típica: quédate la escalera 5-6-7 con la J (5 + J = 15) y echa la K y el 2.",
        },
      ],
    },
    {
      heading: "2. La carta de corte (y His Heels)",
      blocks: [{ type: "p", text: "El jugador que no reparte corta la baraja y el repartidor descubre la carta de arriba: la **carta de corte**. No se juega, pero cuenta como quinta carta para las dos manos y para la cuna en el recuento. **Si la carta de corte es una J, el repartidor se apunta 2 al instante**: es **His Heels**." }],
    },
    {
      heading: "3. La jugada hasta 31",
      blocks: [
        { type: "p", text: "El que no reparte juega la primera carta boca arriba y dice su valor. Por turnos, cada uno juega una carta y dice la **cuenta acumulada**. Puntúas por lo que consigue tu carta:" },
        {
          type: "table",
          head: ["Juegas una carta que…", "Puntos"],
          rows: [
            ["deja la cuenta justo en **15**", "2"],
            ["deja la cuenta justo en **31**", "2"],
            ["hace **pareja** con la carta anterior", "2"],
            ["hace **trío** seguido", "6"],
            ["hace **cuatro iguales** seguidas", "12"],
            ["completa una **escalera** de 3 o más con las últimas cartas (en cualquier orden)", "1 por carta"],
            ["es la **última carta** antes de un Go o del final de la jugada", "1"],
          ],
          caption: "Puntos de la jugada. Llegar justo a 31 da 2 en total, no 2 más 1.",
        },
        { type: "p", text: "**La cuenta nunca puede pasar de 31.** Si no puedes jugar sin pasarte, di **Go**. Tu rival sigue jugando cartas mientras pueda y se apunta 1 por el go (o 2 si llega justo a 31). La cuenta vuelve a 0 con el siguiente jugador y se sigue hasta que las dos manos quedan vacías. La última carta de la jugada se apunta 1." },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["7♣"] }, { up: ["8♥"] }, { up: ["6♦"] }, { up: ["9♠"] }], ring: ["c1", "c3"], note: "7 → 15, luego 21, luego 30" },
          alt: "Cuatro cartas en fila: 7 de tréboles, 8 de corazones, 6 de diamantes y 9 de picas. El 8 y el 9 están marcados.",
          caption: "7 y luego 8 hacen 15: 2 puntos. El 6 suma 21 y hace la escalera 6-7-8: 3. El 9 suma 30 y hace una escalera de cuatro, 6-7-8-9: 4.",
        },
      ],
    },
    {
      heading: "4. El recuento de las manos",
      blocks: [
        { type: "p", text: "Tras la jugada, cada uno recoge sus cuatro cartas y las cuenta **con la carta de corte**. **Cuenta primero el que no reparte**, luego el repartidor y por último el repartidor cuenta la cuna. Contar primero importa al final: si el que no reparte llega a 121, la mano del repartidor ya no se cuenta." },
        {
          type: "ul",
          items: [
            "**Quinces:** cada combinación distinta de cartas que suma 15 vale 2.",
            "**Parejas:** cada pareja vale 2 (un trío son 6 y cuatro iguales, 12).",
            "**Escaleras:** 1 punto por carta en cada escalera de 3 o más.",
            "**Color:** cuatro cartas del mismo palo en la mano valen 4, o 5 si la carta de corte también es de ese palo. La cuna solo puntúa color si las cinco cartas lo son.",
            "**His Nobs:** la J del mismo palo que la carta de corte vale 1.",
          ],
        },
        { type: "p", text: "Nuestra [guía de puntuación del cribbage](/es/guias/puntuacion-cribbage/) explica paso a paso cómo contar una mano, con la tabla completa." },
      ],
    },
    {
      heading: "5. Ganar la partida",
      blocks: [
        { type: "p", text: "Cada jugador mueve dos clavijas: la de atrás salta por delante de la otra tantos agujeros como puntos acaba de ganar, así la distancia muestra la última puntuación. **El primero en llegar a 121 gana en el acto**, aunque sea a mitad de la jugada o del recuento. Si el perdedor no ha llegado a 91 es un **skunk** (suele contar como victoria doble), y si no ha llegado a 61, un **doble skunk**." },
        { type: "tip", text: "En el [cribbage de GameLake](/es/juegos/cribbage/) Hops cuenta cada mano en voz alta (quince dos, quince cuatro…) para que aprendas a contar jugando, y Enséñame te muestra las dos mejores cartas para echar." },
      ],
    },
  ],
  faq: [
    ["¿Cuántas cartas se reparten en el cribbage?", "A dos jugadores, 6 cartas a cada uno: se echan 2 a la cuna y se juega con 4. A tres jugadores, 5 cartas cada uno más una de la baraja a la cuna; a cuatro, 5 cada uno, por parejas."],
    ["¿Quién cuenta primero en el cribbage?", "El que no reparte cuenta primero, luego el repartidor cuenta su mano y después la cuna. La jugada también la empieza el que no reparte."],
    ["¿Qué se lleva el repartidor en el cribbage?", "La cuna, una segunda mano de cuatro cartas formada por las dos que echó cada jugador, contada con la carta de corte. Además se apunta 2 si la carta de corte es una J (His Heels)."],
    ["¿Qué pasa si no puedes jugar en el cribbage?", "Dices Go. El otro sigue jugando las cartas que quepan sin pasar de 31 y se apunta 1 por el go, o 2 si llega justo a 31. Después la cuenta vuelve a cero."],
    ["¿Qué es un skunk en el cribbage?", "Ganar llegando a 121 antes de que el perdedor llegue a 91. Antes de 61 es un doble skunk. Muchos jugadores cuentan un skunk como dos partidas ganadas."],
    ["¿Cuánto dura una partida de cribbage?", "Normalmente de 15 a 25 minutos a dos jugadores. Online, con el recuento automático, una partida a 121 suele durar unos 10 minutos."],
  ],
  related: ["cribbage-scoring", "best-cribbage-hand-and-strategy", "how-to-play-pinochle"],
};

export default article;
