import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-bidding-strategy",
  slug: "estrategia-subasta-pinochle",
  game: "pinochle",
  title: "Estrategia de subasta en el Pinochle: cuánto pujar",
  seoTitle: "Pinochle: estrategia de subasta | GameLake",
  description: "Estrategia de subasta para el Pinochle por parejas: cuenta tus cantos, valora el largo del triunfo, lee las pujas de tu compañero y evita no cumplir.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Una buena puja en el Pinochle es **tus cantos + unos 20–40 de tu compañero + las bazas que esperas** (unos 100–130 con una mano normal, más con triunfo largo y ases). Puja para ganar la subasta solo si tienes **un palo de triunfo de 5 cartas o más**; con palos cortos, pasa y deja que tus cantos sumen gratis. No cumplir cuesta toda la puja, así que **puja lo que vas a hacer, no lo que esperas hacer**.",
  sections: [
    {
      heading: "Cuenta antes de pujar",
      blocks: [
        {
          type: "ol",
          items: [
            "Elige el palo que pondrías de triunfo: el más largo, a ser posible con A y 10.",
            "Suma tus cantos con ese palo de triunfo.",
            "Añade 20–40 por los cantos de tu compañero.",
            "Añade las bazas que esperas: 100–130 lo normal, hasta 150 o más con 6 triunfos y dos ases.",
          ],
        },
      ],
    },
    {
      heading: "Lo que más cuenta es el largo del triunfo",
      blocks: [
        {
          type: "table",
          head: ["Triunfos en la mano", "Qué significa", "¿Pujar?"],
          rows: [
            ["4 o menos", "Te van a fallar por encima", "Pasa, salvo cantos enormes"],
            ["5", "Contrato jugable", "Puja si tus cantos son decentes"],
            ["6 o más", "Controlas la mano", "Puja con confianza"],
          ],
        },
        { type: "tip", text: "Los ases ganan bazas y suman puntos. Dos ases en tu palo de triunfo valen más que un matrimonio de más." },
      ],
    },
    {
      heading: "Lee a tu compañero",
      blocks: [{ type: "p", text: "La primera puja de tu compañero dice algo. Un salto (por ejemplo, de 250 directamente a 300) suele indicar buenos cantos o un palo largo; una puja mínima puede ser solo una señal para mantener viva la subasta. Si tu compañero puja fuerte y tú tienes apoyo (ases, un matrimonio en su palo), sigue pujando." }],
    },
    {
      heading: "Evita no cumplir",
      blocks: [
        {
          type: "ul",
          items: [
            "Recuerda lo que cuesta: no cumplir a 350 cambia el marcador en 350 más lo que habrías hecho pasando.",
            "Cuando esté justo, **pasa**: tus cantos siguen contando si tu equipo gana una baza.",
            "Al final de la partida, puja con más atrevimiento solo si no cumplir no puede hacerte perder la partida.",
          ],
        },
        { type: "p", text: "Pruébalo en el [Pinochle](/es/juegos/pinochle/): en Fácil y Medio, **Enséñame** te sugiere una puja y te muestra los cantos que está contando." },
      ],
    },
  ],
  faq: [
    ["¿Cuál es una buena puja de salida en el Pinochle?", "Con cantos normales y cinco triunfos, sal con la mínima (250) y deja que la subasta te cuente más."],
    ["¿Cuántos puntos de bazas puedo esperar?", "Unos 100–130 con una mano normal; más con triunfo largo y varios ases."],
    ["¿Pujo con un palo largo aunque tenga pocos cantos?", "A menudo sí: 6 o más triunfos con ases pueden ganar por sí solos la mayoría de los 250 puntos de bazas."],
    ["¿Qué pasa si gano la subasta y no cumplo?", "Tu equipo no cumple y resta lo pujado de su marcador."],
  ],
  related: ["how-to-play-pinochle", "pinochle-scoring-and-meld", "spades-strategy"],
};

export default article;
