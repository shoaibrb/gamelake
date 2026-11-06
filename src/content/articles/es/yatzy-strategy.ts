import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "yatzy-strategy",
  slug: "estrategia-yatzy",
  game: "yatzy",
  title: "Estrategia de Yatzy: qué dados guardar y dónde apuntar",
  seoTitle: "Estrategia de Yatzy: qué dados guardar | GameLake",
  description: "Estrategia de Yatzy que funciona: cómo conseguir el bono de 63 puntos, qué dados guardar, cuándo ir a por escaleras y Yatzy, y qué casilla sacrificar.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "La mejor estrategia de Yatzy es **ir primero a por el bono de arriba**: consigue tres o más de cada número de Unos a Seises, porque esos 35 puntos suelen decidir la partida. **Guarda parejas y tríos de números altos**, busca escaleras solo desde **cuatro seguidos abiertos por los dos lados** (2-3-4-5), reserva la **Suerte** para una mala tirada al final y, cuando tengas que apuntar un 0, **sacrifica los Unos o, al final de la partida, el Yatzy**.",
  sections: [
    {
      heading: "1. Primero, el bono de arriba",
      blocks: [
        { type: "p", text: "El bono de 35 puntos por llegar a 63 de Unos a Seises vale más que un full. **63 son exactamente tres de cada número**, así que piensa en cada casilla de arriba como «trío o mejor». Sacar cuatro de un número es un crédito que puedes gastar en una casilla más floja: cuatro seises (24) son 6 por encima de la media, suficiente para cubrir un 0 en los Unos." },
        {
          type: "table",
          head: ["Casilla", "Media (tres dados)", "Con cuatro dados"],
          rows: [
            ["Unos", "3", "+1"],
            ["Doses", "6", "+2"],
            ["Treses", "9", "+3"],
            ["Cuatros", "12", "+4"],
            ["Cincos", "15", "+5"],
            ["Seises", "18", "+6"],
          ],
          caption: "Lleva la cuenta de cuánto vas «por encima o por debajo»: si al llenar la parte de arriba estás a la par o por encima, el bono es tuyo.",
        },
      ],
    },
    {
      heading: "2. Qué guardar tras la primera tirada",
      blocks: [
        {
          type: "ol",
          items: [
            "**Tres o cuatro iguales:** guárdalos. Ve a por más del mismo número; el resultado sirve para una casilla de arriba, Trío, Póker o Yatzy.",
            "**Cuatro seguidos abiertos por los dos lados** (2-3-4-5): guárdalos. Un 1 o un 6 hace escalera larga, más o menos un 56 % de probabilidad en dos tiradas.",
            "**Dos parejas:** guárdalas para el full: alrededor de un 56 % en dos tiradas.",
            "**Una pareja:** guarda la pareja (mejor si es alta) y vuelve a tirar tres dados.",
            "**Nada:** guarda el dado más alto o una escalera corta y tira el resto, o apunta Suerte si es tarde en la partida.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Escalera", dice: [2, 3, 4, 5, 5], keep: [0, 1, 2, 3], dim: [4], pts: "1 o 6" },
              { label: "Pareja", dice: [6, 6, 1, 3, 4], keep: [0, 1], dim: [2, 3, 4], pts: "Seises" },
            ],
          },
          alt: "Dos tiradas de ejemplo. Primera: 2, 3, 4, 5, 5, guardando 2-3-4-5 y volviendo a tirar un 5 en busca de un 1 o un 6. Segunda: 6, 6, 1, 3, 4, guardando los dos seises.",
          caption: "Arriba: cuatro seguidos abiertos, guárdalos. Abajo: una pareja y una escalera corta; al principio de la partida, los seises valen más.",
        },
      ],
    },
    {
      heading: "3. Escaleras: busca las abiertas",
      blocks: [
        { type: "p", text: "Una escalera **abierta por los dos lados** (2-3-4-5) tiene dos formas de completarse. Una cerrada (1-2-3-4 o 3-4-5-6) solo tiene una, más o menos un 31 % en dos tiradas. Al principio de la partida, nunca rompas una pareja de seises por tres dados seguidos." },
        { type: "tip", text: "La escalera corta y la larga valen lo mismo sean cuales sean los números, así que apúntalas en cuanto las saques." },
      ],
    },
    {
      heading: "4. Ir a por el Yatzy",
      blocks: [{ type: "p", text: "Guardando en cada tirada el número que más se repite, consigues un Yatzy en **alrededor del 4,6 % de los turnos**, más o menos una vez cada 22 intentos. En una partida entera las opciones de sacar al menos uno son mejores de lo que parece, porque las tiradas de trío y póker te dan oportunidades extra. En el Yatzy clásico cada Yatzy extra vale +100, así que merece la pena buscarlo cuando la parte de arriba está segura." }],
    },
    {
      heading: "5. Dónde apuntar un cero",
      blocks: [
        {
          type: "ul",
          items: [
            "**Primero en los Unos.** Solo valen 3 a la par, así que un 0 apenas afecta al bono.",
            "**En el Yatzy, al final de la partida.** Con dos o tres turnos por delante, la probabilidad de otro Yatzy es pequeña.",
            "**No en la Suerte.** La Suerte es tu red de seguridad para una tirada alta que no encaja en ningún sitio; usarla pronto por 14 puntos es desperdiciarla.",
            "**La escalera corta antes que la larga** en el Yatzy escandinavo, donde solo valen 15 y 20.",
          ],
        },
        { type: "tip", text: "Practica en el [Yatzy de GameLake](/es/juegos/yatzy/): Enséñame te dice qué dados guardar o en qué casilla apuntar, con el motivo. Hops en Difícil juega por valor esperado, así que si le ganas, estás jugando bien. ¿Eres nuevo? Empieza por [cómo jugar al Yatzy](/es/guias/como-jugar-yatzy/)." },
      ],
    },
  ],
  faq: [
    ["¿Cuál es la mejor estrategia en el Yatzy?", "Ir a por el bono de arriba con al menos tres de cada número de Unos a Seises, guardar parejas y tríos altos, buscar solo escaleras abiertas, guardar la Suerte para emergencias y apuntar los ceros en los Unos o, al final, en el Yatzy."],
    ["¿Qué es una buena puntuación en el Yatzy?", "En el Yatzy clásico, 200 es una partida sólida y 250 es muy buena. Con un juego perfecto la media es algo más de 250 puntos."],
    ["¿Qué probabilidad hay de sacar un Yatzy?", "Más o menos 1 entre 1.296 en una sola tirada de cinco dados, y alrededor del 4,6 % en un turno completo de tres tiradas guardando el número que más se repite."],
    ["¿Mejor ir a por escalera o a por pareja?", "Al principio de la partida, guarda una pareja alta antes que tres dados seguidos. Guarda cuatro seguidos si están abiertos por los dos lados (como 2-3-4-5): se completan alrededor del 56 % de las veces en dos tiradas."],
    ["¿Cuándo usar la Suerte en el Yatzy?", "Al final de la partida, con una tirada alta (20 o más) que no encaje en ninguna casilla libre. Usarla pronto con un total bajo desperdicia tu red de seguridad."],
  ],
  related: ["how-to-play-yatzy", "farkle-strategy", "shut-the-box-strategy"],
};

export default article;
