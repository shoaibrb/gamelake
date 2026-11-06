import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-yatzy",
  slug: "como-jugar-yatzy",
  game: "yatzy",
  title: "Cómo jugar al Yatzy: reglas y puntuación",
  seoTitle: "Cómo jugar al Yatzy: reglas y puntos | GameLake",
  description: "Reglas del Yatzy explicadas fácil: cinco dados, tres tiradas, cada casilla, el bono de 63, el full y las escaleras, clásico y escandinavo.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jugar al Yatzy, en tu turno **tiras cinco dados hasta tres veces**, guardando los que quieras entre tiradas, y luego **apuntas el resultado en una casilla libre** de tu hoja. Cada casilla se usa una sola vez, así que tras 13 turnos (15 en el Yatzy escandinavo) la hoja está llena y **gana el total más alto**. Suma **63 o más en la parte de arriba** para llevarte un bono, y cinco iguales, un **Yatzy, vale 50**.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [{ type: "p", text: "Cinco dados de seis caras, una hoja de puntuación por jugador y un lápiz. Puede jugar cualquier número de personas. El Yatzy es el juego familiar de dominio público en el que se basa la versión de marca Yahtzee; las reglas son casi iguales. [Juega al Yatzy online](/es/juegos/yatzy/) y los dados, la hoja y las sumas se hacen solos." }],
    },
    {
      heading: "Un turno, paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "Tira los cinco dados.",
            "Aparta los dados que quieras guardar y vuelve a tirar el resto. Puedes cambiar de idea: los dados guardados tras la primera tirada se pueden volver a tirar en la tercera.",
            "Tira una tercera vez si quieres. Para cuando estés contento.",
            "Elige **una casilla libre** y apunta la puntuación. Si nada encaja, igualmente tienes que rellenar una casilla con un 0 (tachándola).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Tirada 1", dice: [4, 4, 2, 6, 4], keep: [0, 1, 4] },
              { label: "Tirada 2", dice: [4, 4, 3, 2, 4], keep: [0, 1, 4] },
              { label: "Tirada 3", dice: [4, 4, 4, 4, 4], keep: [0, 1, 2, 3, 4], pts: "¡Yatzy! 50" },
            ],
          },
          alt: "Tres tiradas de cinco dados. Tirada 1: 4, 4, 2, 6, 4, guardando los tres cuatros. Tirada 2: 4, 4, 3, 2, 4, guardando otra vez los cuatros. Tirada 3: cinco cuatros, apuntados como Yatzy por 50.",
          caption: "Guarda los tres cuatros y tira los otros dos dados: la tercera tirada hace un Yatzy.",
        },
      ],
    },
    {
      heading: "La hoja de puntuación (Yatzy clásico)",
      blocks: [
        {
          type: "table",
          head: ["Casilla", "Qué necesitas", "Puntos"],
          rows: [
            ["Unos a Seises", "Cualquier tirada", "Solo se suman los dados de ese número (tres cincos en Cincos = 15)"],
            ["Bono de arriba", "63 o más de Unos a Seises", "35"],
            ["Trío", "Al menos tres iguales", "Suma de los cinco dados"],
            ["Póker", "Al menos cuatro iguales", "Suma de los cinco dados"],
            ["Full", "Tres de un número y dos de otro", "25"],
            ["Escalera corta", "Cuatro seguidos (1-2-3-4, 2-3-4-5 o 3-4-5-6)", "30"],
            ["Escalera larga", "Cinco seguidos (1-2-3-4-5 o 2-3-4-5-6)", "40"],
            ["Yatzy", "Cinco iguales", "50"],
            ["Suerte", "Cualquier cosa", "Suma de los cinco dados"],
          ],
          caption: "Cada Yatzy extra después de haber apuntado un 50 da +100 y cuenta como comodín.",
        },
      ],
    },
    {
      heading: "¿Qué es un full en el Yatzy?",
      blocks: [
        { type: "p", text: "Un **full son tres dados de un número y dos de otro**, como 3-3-3-6-6. En el Yatzy clásico siempre vale **25**, sean cuales sean los números. Cinco iguales no cuentan como full en la mayoría de reglas (no hay un segundo número), salvo que se jueguen como comodín." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Full", dice: [3, 3, 3, 6, 6], keep: [0, 1, 2, 3, 4], pts: "25" }] },
          alt: "Cinco dados: 3, 3, 3, 6, 6, un full que vale 25.",
          caption: "Tres treses y dos seises: un full.",
        },
      ],
    },
    {
      heading: "El bono de arriba",
      blocks: [{ type: "p", text: "Suma de Unos a Seises. Si el total es **63 o más**, ganas un **bono de 35** (50 en el Yatzy escandinavo). 63 son exactamente **tres de cada número** (3 + 6 + 9 + 12 + 15 + 18), así que apunta a tener al menos tres dados en cada casilla de arriba. Cuatro cincos o seises compensan una casilla floja en otro sitio." }],
    },
    {
      heading: "El Yatzy escandinavo",
      blocks: [
        { type: "p", text: "En Dinamarca, Suecia, Noruega y Finlandia, el Yatzy tiene 15 casillas y solo cuentan los dados que forman la combinación:" },
        {
          type: "table",
          head: ["Casilla", "Puntos"],
          rows: [
            ["Pareja / Doble pareja", "Solo los dados emparejados (dos seises = 12)"],
            ["Trío / Póker", "Solo los dados iguales"],
            ["Escalera corta 1-2-3-4-5", "15"],
            ["Escalera larga 2-3-4-5-6", "20"],
            ["Full", "Suma de los cinco dados"],
            ["Suerte", "Suma de los cinco dados"],
            ["Yatzy", "50"],
            ["Bono (63 o más arriba)", "50"],
          ],
          caption: "En la versión escandinava no hay comodines ni bono por Yatzy extra.",
        },
        { type: "tip", text: "El [Yatzy de GameLake](/es/juegos/yatzy/) tiene las dos hojas: elige Clásica o Escandinava antes de empezar. Las casillas libres siempre muestran lo que valdrían tus dados, así que nunca tienes que sumar. ¿Quieres más? Lee nuestra [estrategia de Yatzy](/es/guias/estrategia-yatzy/)." },
      ],
    },
  ],
  faq: [
    ["¿Cuántos dados se usan en el Yatzy?", "Cinco. Tiras los cinco y luego puedes volver a tirar los que quieras hasta dos veces más en tu turno."],
    ["¿Cuántas tiradas hay en el Yatzy?", "Hasta tres por turno: la primera tirada y dos más. Puedes parar después de cualquiera."],
    ["¿Qué es un full en el Yatzy?", "Tres de un número y dos de otro, como 2-2-2-5-5. Vale 25 en el Yatzy clásico, o la suma de los dados en el escandinavo."],
    ["¿Qué es una escalera corta en el Yatzy?", "Cuatro dados seguidos (1-2-3-4, 2-3-4-5 o 3-4-5-6), que valen 30 en el Yatzy clásico. En el escandinavo tiene que ser exactamente 1-2-3-4-5, por 15."],
    ["¿Hay que rellenar una casilla en cada turno?", "Sí. Si nada encaja, elige una casilla para apuntar un 0. Escoge una que te importe poco, como los Unos."],
  ],
  related: ["yatzy-strategy", "farkle-rules", "how-to-play-shut-the-box"],
};

export default article;
