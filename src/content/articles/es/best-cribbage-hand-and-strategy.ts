import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "best-cribbage-hand-and-strategy",
  slug: "mejor-mano-y-estrategia-cribbage",
  game: "cribbage",
  title: "La mejor mano de cribbage y estrategia para sumar más",
  seoTitle: "Mejor mano de cribbage (29) y estrategia | GameLake",
  description: "Las manos más altas del cribbage (29, 28, 24), qué echar a la cuna, qué cartas quedarse y consejos para la jugada que ganan partidas ajustadas.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "La mejor mano del cribbage vale **29**: tres cincos y la J en la mano, con el **cuarto 5 como carta de corte, del mismo palo que la J**. Tiene ocho quinces (16), cuatro iguales (12) y His Nobs (1). Para sumar bien en cada mano, **quédate cincos, cartas de diez, parejas y escaleras**, echa lo mejor que te sobre a **tu propia cuna** y lo peor a la de tu rival, y juega para **no dejar nunca la cuenta en 5 o 21**.",
  sections: [
    {
      heading: "Las manos más altas del cribbage",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["5♣"] }, { up: ["5♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c3", "c4"], note: "La mano de 29: la J♠ coincide con el 5♠ de corte" },
          alt: "La mano de 29: 5 de corazones, 5 de tréboles, 5 de diamantes y J de picas, con el 5 de picas como carta de corte. La J y la carta de corte están marcadas.",
          caption: "29: la J hace 15 con cada uno de los cuatro cincos, los cincos hacen 15 de cuatro maneras de tres en tres, cuatro iguales son 12 y His Nobs 1.",
        },
        {
          type: "table",
          head: ["Mano + corte", "Puntos", "Por qué"],
          rows: [
            ["5-5-5-J + 5 (la J del palo de la carta de corte)", "29", "8 quinces, cuatro iguales, His Nobs"],
            ["5-5-5-5 + cualquier 10, J, Q o K", "28", "8 quinces, cuatro iguales"],
            ["5-5-5-J + 5 (J de otro palo)", "28", "lo mismo, sin His Nobs"],
            ["4-4-5-5 + 6, o 4-5-5-6 + 4", "24", "4 quinces, 2 parejas, 4 escaleras de tres"],
            ["3-3-3-3 + 9", "24", "6 quinces, cuatro iguales"],
          ],
          caption: "Un 29 sale más o menos una vez cada 216.000 manos. La mayoría de jugadores nunca lo ve.",
        },
      ],
    },
    {
      heading: "Qué echar a la cuna",
      blocks: [
        { type: "p", text: "El descarte es la decisión más importante del cribbage. Te quedas cuatro cartas, pero en realidad eliges **una mano y una cuna** a la vez:" },
        {
          type: "ul",
          items: [
            "**Tu cuna (has repartido tú):** echa cartas que puntúen juntas: un 5, una pareja, dos cartas que sumen 15 (7-8, 6-9, 5-10) o cartas seguidas (6-7). Cada punto ahí es tuyo.",
            "**La cuna de tu rival:** echa cartas separadas que no puedan sumar 15 juntas, como una K y un 9, o una Q y un 2. **No eches nunca un 5** a su cuna si puedes evitarlo: con tantas cartas de diez en la baraja, el 5 es la mejor carta para una cuna.",
            "**Quédate combinaciones que la carta de corte pueda mejorar:** 6-7-8 con un 9 puede ganar escaleras con un 5, 6, 7, 8, 9 o 10 de corte.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♦"] }, { up: ["5♣"] }, { up: ["6♥"] }, { up: ["6♠"] }, { up: ["K♦"] }, { up: ["9♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "Reparte Hops: la K y el 9 van a su cuna" },
          alt: "Seis cartas: 4 de diamantes, 5 de tréboles, 6 de corazones, 6 de picas, K de diamantes y 9 de tréboles. Las cuatro primeras están marcadas en lima para quedárselas; la K y el 9, en naranja, son el descarte.",
          caption: "Quédate 4-5-6-6 (escalera doble y 2 quinces: 12 antes del corte). La K y el 9 no hacen nada juntos en la cuna de Hops.",
        },
      ],
    },
    {
      heading: "Estrategia en la jugada",
      blocks: [
        {
          type: "ol",
          items: [
            "**Sal con una carta menor que 5** (del as al 4). Nada de lo que juegue tu rival después puede hacer 15. El 4 es la salida clásica.",
            "**No dejes la cuenta en 5 ni en 21.** Las dieciséis cartas de diez le darían a tu rival 15 o 31, y 2 puntos.",
            "**Piensa antes de hacer pareja.** Emparejar su carta te da 2, pero si él tiene la tercera, se apunta 6.",
            "**Cuidado con las escaleras.** Si pone un 7 sobre tu 6, un 5 o un 8 le dará luego una escalera de tres.",
            "**Guarda una carta baja para el final.** Un as o un 2 suele llevarse el 31 o el punto de la última carta.",
          ],
        },
      ],
    },
    {
      heading: "Jugar según el marcador",
      blocks: [
        { type: "p", text: "Al final, el marcador decide cómo jugar. Un jugador suma de media unos 26 puntos cada dos manos (jugada, mano y cuna), así que mira a qué distancia de 121 estáis tú y tu rival:" },
        {
          type: "ul",
          items: [
            "**Vas por delante:** juega seguro. Descarta a la defensiva, evita parejas y escaleras arriesgadas y deja a tu rival pocos puntos en la jugada.",
            "**Vas por detrás:** arriésgate. Quédate la mano con la puntuación posible más alta y busca jugadas grandes.",
            "**Contar primero importa.** El que no reparte cuenta primero. Si los dos están cerca, puede ganar antes de que se cuente la mano del repartidor.",
          ],
        },
        { type: "tip", text: "Practica todo esto en el [cribbage de GameLake](/es/juegos/cribbage/): Enséñame te muestra las dos mejores cartas para echar y la mejor carta para jugar, con el motivo, y Hops en Difícil tiene en cuenta todas las cartas de corte posibles. ¿Aún te cuesta contar? Empieza por la [puntuación del cribbage](/es/guias/puntuacion-cribbage/)." },
      ],
    },
  ],
  faq: [
    ["¿Cuál es la mejor mano del cribbage?", "29: 5-5-5 y una J en la mano, con el cuarto 5 como carta de corte del palo de la J. Suma 16 por quinces, 12 por cuatro iguales y 1 por His Nobs."],
    ["¿Cuál es la segunda mejor mano del cribbage?", "28: cuatro cincos con cualquier carta de diez como corte, o 5-5-5-J con un 5 de corte de otro palo que la J."],
    ["¿Qué tan rara es una mano de 29?", "Más o menos 1 de cada 216.000 manos. Muchos jugadores de toda la vida nunca la consiguen."],
    ["¿Se debe echar un 5 a la cuna del rival?", "Casi nunca. Un 5 hace 15 con cada 10, J, Q y K, así que es la mejor carta que puede recibir una cuna."],
    ["¿Cuál es la mejor carta para salir en el cribbage?", "Un 4 o menos, para que tu rival no pueda hacer 15 al responder. El 4 es la salida clásica: guarda tus cartas bajas para más adelante."],
    ["¿El cribbage es suerte o habilidad?", "Las dos cosas. Las cartas deciden manos sueltas, pero en muchas partidas los buenos descartes y una jugada cuidadosa ganan bastante más a menudo."],
  ],
  related: ["how-to-play-cribbage", "cribbage-scoring", "pinochle-bidding-strategy"],
};

export default article;
