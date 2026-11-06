import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "shut-the-box-strategy",
  slug: "estrategia-cierra-la-caja",
  game: "shutthebox",
  title: "Estrategia de Cierra la Caja: qué fichas bajar",
  seoTitle: "Cierra la Caja: estrategia y probabilidades | GameLake",
  description: "Estrategia de Cierra la Caja con probabilidades reales: por qué bajar la ficha más alta, cuándo tirar un dado y cada cuánto se puede cerrar la caja.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "La mejor estrategia en Cierra la Caja es sencilla: **baja la ficha más alta que puedas por sí sola** (sacas 9, baja el 9, no 5 + 4) y **pasa a un dado** cuando las fichas abiertas sumen 6 o menos. Las fichas grandes son las más difíciles de bajar después, y tener muchas fichas pequeñas abiertas te da más formas de aprovechar cada tirada. Jugando perfecto, cierras la caja en un **9,8 % de las partidas**.",
  sections: [
    {
      heading: "Baja primero las fichas grandes",
      blocks: [
        { type: "p", text: "Pocas tiradas pueden bajar un 9 (el 9 en sí, o una suma que lo incluya), y en cuanto el 7, el 8 y el 9 están bajados todo se vuelve más fácil. Así que cuando tu tirada coincide con una ficha abierta, **baja esa ficha** en lugar de repartirla en fichas pequeñas." },
        {
          type: "table",
          head: ["Sacas", "Mejor jugada", "Probabilidad de cerrar la caja después", "Segunda mejor"],
          rows: [
            ["9", "bajar 9", "14,5 %", "1 + 8: 6,5 %"],
            ["8", "bajar 8", "11,9 %", "3 + 5: 5,8 %"],
            ["7", "bajar 7", "9,8 %", "2 + 5: 4,8 %"],
            ["6", "bajar 6", "9,0 %", "1 + 5: 4,3 %"],
            ["10", "1 + 9", "8,7 %", "2 + 8: 7,4 %"],
            ["12", "3 + 9", "10,7 %", "4 + 8: 9,7 %"],
          ],
          caption: "Primera tirada, caja llena y juego perfecto después (calculado con exactitud).",
        },
        { type: "tip", text: "Repartir un 6 en 1 + 2 + 3 desperdicia tus mejores fichas pequeñas: tu probabilidad baja del 9,0 % al 1,5 %." },
      ],
    },
    {
      heading: "Cuando sacas 10 o más",
      blocks: [{ type: "p", text: "Ninguna ficha sola coincide, así que usa el **9 (o la ficha más alta que tengas) más la ficha pequeña que complete el resto**: 10 = 9 + 1, 11 = 9 + 2, 12 = 9 + 3. Bajar una ficha grande sigue valiendo más que guardar un 1 o un 2." }],
    },
    {
      heading: "¿Uno o dos dados?",
      blocks: [
        { type: "p", text: "Cuando el 7, el 8 y el 9 están bajados puedes tirar un solo dado. Con dos dados nunca sale un 1 y un 2 sale solo 1 vez de cada 36, así que **con fichas pequeñas abiertas, gana un dado**." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Dos dados", dice: [1, 2], pts: "6 % para cerrar" }, { label: "Un dado", dice: [1], pts: "22 % para cerrar" }] },
          alt: "Quedan abiertas las fichas 1 y 2. Con dos dados cierras la caja el 6 % de las veces; con un dado, el 22 %.",
          caption: "Con solo el 1 y el 2 abiertos, un dado es casi cuatro veces mejor.",
        },
        {
          type: "table",
          head: ["Fichas aún abiertas", "Dos dados", "Un dado"],
          rows: [
            ["1, 2", "6 %", "22 %"],
            ["1, 2, 3", "19 %", "33 %"],
            ["1, 5", "16 %", "22 %"],
            ["1, 2, 4", "24 %", "19 %"],
            ["3, 4", "19 %", "6 %"],
          ],
          caption: "Probabilidad de cerrar la caja desde ahí, con juego perfecto. Un dado es mejor salvo que las fichas sumen 7 o más.",
        },
        { type: "p", text: "La regla práctica: **un dado cuando las fichas abiertas suman 6 o menos**, dos dados cuando suman 7 o más." },
      ],
    },
    {
      heading: "¿Cada cuánto se puede cerrar la caja?",
      blocks: [
        { type: "p", text: "Eligiendo perfecto en cada tirada, más o menos **1 partida de cada 10** (9,8 %). La mayoría de partidas terminan con algunas fichas pequeñas abiertas, así que la verdadera lucha es acabar con pocos puntos: terminar solo con el 1 y el 2 abiertos (3 puntos) gana a casi todo el mundo." },
        { type: "p", text: "Practica contra Hops en [Cierra la Caja](/es/juegos/cierra-la-caja/): pulsa **Enséñame** y te enseña las mejores fichas para tu tirada y por qué." },
      ],
    },
  ],
  faq: [
    ["¿Cuál es la mejor primera jugada en Cierra la Caja?", "Baja la ficha que coincide exactamente con tu tirada. Con 10, 11 o 12, baja el 9 más la ficha pequeña que completa la diferencia."],
    ["¿Tiro uno o dos dados?", "Un dado cuando las fichas abiertas suman 6 o menos, dos dados cuando suman 7 o más."],
    ["¿Qué probabilidad hay de cerrar la caja?", "Más o menos un 9,8 % jugando perfecto y con la regla de un dado. Sin la opción de un dado es menor."],
    ["¿Cierra la Caja es solo suerte?", "Los dados son suerte, pero tus decisiones cambian mucho tus opciones: repartir siempre las tiradas en fichas pequeñas puede reducir a menos de la mitad la probabilidad de cerrar la caja."],
  ],
  related: ["how-to-play-shut-the-box", "farkle-strategy", "farkle-scoring"],
};

export default article;
