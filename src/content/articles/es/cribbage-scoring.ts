import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "cribbage-scoring",
  slug: "puntuacion-cribbage",
  game: "cribbage",
  title: "Puntuación del cribbage: cómo contar una mano (con tabla)",
  seoTitle: "Puntuación del cribbage: tabla y recuento | GameLake",
  description: "Cómo contar una mano de cribbage: quinces, parejas, escaleras, color y nobs, la tabla completa de puntos, los puntos de la jugada y ejemplos resueltos.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para contar una mano de cribbage, toma tus **cuatro cartas más la carta de corte** y suma: **2 puntos por cada combinación que haga 15**, **2 por cada pareja**, **1 por carta en cada escalera** de tres o más, **4 por un color de cuatro cartas** (5 si la carta de corte coincide) y **1 por la J del palo de la carta de corte** (His Nobs). Cuenta en ese orden y en voz alta: «quince dos, quince cuatro y una pareja, seis».",
  sections: [
    {
      heading: "Tabla de puntuación del cribbage",
      blocks: [
        {
          type: "table",
          head: ["Combinación", "Puntos", "Cuándo"],
          rows: [
            ["Quince (cartas que suman 15)", "2 cada uno", "Jugada y recuento"],
            ["Pareja", "2", "Jugada y recuento"],
            ["Trío", "6", "Jugada y recuento"],
            ["Cuatro iguales", "12", "Jugada y recuento"],
            ["Escalera de 3, 4 o 5 cartas", "1 por carta", "Jugada y recuento"],
            ["Color: 4 cartas de un palo en la mano", "4 (5 con la carta de corte)", "Recuento (solo la mano)"],
            ["Color en la cuna (las 5 cartas)", "5", "Recuento (cuna)"],
            ["His Nobs: J del palo de la carta de corte", "1", "Recuento"],
            ["His Heels: la carta de corte es una J", "2 para el repartidor", "Corte"],
            ["Justo 31", "2", "Jugada"],
            ["Go, o la última carta", "1", "Jugada"],
          ],
          caption: "Valor de las cartas: as = 1, del 2 al 10 su número, J, Q y K = 10.",
        },
      ],
    },
    {
      heading: "Cómo contar una mano, paso a paso",
      blocks: [
        { type: "p", text: "Contar es fácil si sigues siempre el mismo orden. Mira las cinco cartas (tus cuatro más la de corte) y repasa esta lista:" },
        {
          type: "ol",
          items: [
            "**Quinces.** Busca cada grupo distinto de cartas que sume 15: de dos, tres, cuatro o las cinco. Cada grupo vale 2.",
            "**Parejas.** Cada pareja de cartas del mismo valor vale 2. Un trío contiene tres parejas (6) y cuatro iguales, seis parejas (12).",
            "**Escaleras.** Una escalera son tres o más cartas seguidas, sin importar el palo. Vale 1 por carta. Si una carta está repetida, la escalera cuenta dos veces: 4-5-5-6 son dos escaleras de tres.",
            "**Color.** Cuatro cartas de la mano del mismo palo: 4. Si la carta de corte también es de ese palo: 5.",
            "**Nobs.** Una J en tu mano del mismo palo que la carta de corte: 1.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♥"] }, { up: ["5♣"] }, { up: ["6♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c4"], note: "Mano de cuatro + carta de corte (marcada)" },
          alt: "Una mano de cribbage: 4 de corazones, 5 de tréboles, 6 de diamantes y J de picas, con el 5 de picas como carta de corte, marcado.",
          caption: "Ejemplo: 4♥ 5♣ 6♦ J♠ con el 5♠ de corte vale 17.",
        },
        { type: "p", text: "Contando el ejemplo: **quinces** 4+5+6 dos veces (una con cada 5) y 5+J dos veces: cuatro quinces, **8**. **Pareja** de cincos: **2** (10 hasta ahora). **Escaleras** 4-5-6 dos veces, una con cada 5: **6** (16). **Nobs**: la J♠ coincide con el 5♠ de corte: **1**. Total **17**. En voz alta: «quince dos, cuatro, seis, ocho, una pareja diez, escalera doble dieciséis y nobs diecisiete»." },
      ],
    },
    {
      heading: "Atajos para las escaleras",
      blocks: [
        {
          type: "table",
          head: ["Cartas", "Nombre", "Puntos por escaleras y parejas"],
          rows: [
            ["4-5-5-6", "Escalera doble de tres", "8 (dos escaleras de 3 + una pareja)"],
            ["4-5-5-6-7", "Escalera doble de cuatro", "10 (dos escaleras de 4 + una pareja)"],
            ["4-5-5-5-6", "Escalera triple", "15 (tres escaleras de 3 + un trío)"],
            ["4-4-5-5-6", "Escalera doble doble", "16 (cuatro escaleras de 3 + dos parejas)"],
          ],
          caption: "Los quinces y el nobs se suman aparte.",
        },
      ],
    },
    {
      heading: "Contar la cuna",
      blocks: [{ type: "p", text: "La cuna se cuenta igual que una mano, la cuenta el repartidor después de su propia mano. La única diferencia: **un color en la cuna necesita las cinco cartas** (las cuatro de la cuna y la de corte) del mismo palo. Cuatro de un palo en la cuna no valen nada." }],
    },
    {
      heading: "Puntuaciones imposibles",
      blocks: [
        { type: "p", text: "Ninguna mano puede valer **19, 25, 26 o 27**. Por eso los jugadores bromean con una «mano de diecinueve» cuando no suman nada. La mejor mano posible vale 29; mira [la mejor mano de cribbage](/es/guias/mejor-mano-y-estrategia-cribbage/)." },
        { type: "tip", text: "En el [cribbage de GameLake](/es/juegos/cribbage/) cada recuento se dice en voz alta y cada grupo que puntúa se ilumina por turnos, así puedes comprobar tu propia cuenta." },
      ],
    },
  ],
  faq: [
    ["¿Cómo se cuentan los quinces en el cribbage?", "Busca cada combinación distinta de cartas (dos o más) que sume 15, contando J, Q y K como 10. Cada combinación vale 2 puntos. Una misma carta puede formar parte de varios quinces."],
    ["¿Cuántos puntos vale una escalera en el cribbage?", "1 punto por carta: una escalera de tres vale 3, de cuatro 4 y de cinco 5. Una carta repetida forma una escalera doble, que se cuenta dos veces."],
    ["¿Cuenta el color en la cuna?", "Solo si las cinco cartas, las cuatro de la cuna y la de corte, son del mismo palo. Entonces vale 5 puntos."],
    ["¿Cuánto vale His Nobs?", "1 punto: una J en tu mano o en la cuna del mismo palo que la carta de corte."],
    ["¿Cuánto vale una mano media de cribbage?", "Algo menos de 5 puntos de media, sin contar la cuna. La mayoría de manos valen entre 2 y 10, así que 8 es una buena mano y 12 o más, una gran mano."],
    ["¿Se pueden hacer 19 puntos en el cribbage?", "No. 19, 25, 26 y 27 son imposibles, por eso «19» se usa para una mano que no vale nada."],
  ],
  related: ["how-to-play-cribbage", "best-cribbage-hand-and-strategy"],
};

export default article;
