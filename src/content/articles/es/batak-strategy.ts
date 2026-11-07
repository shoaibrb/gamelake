import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "batak-strategy",
  slug: "estrategia-batak",
  game: "batak",
  title: "Estrategia de Batak: cómo pujar y ganar al Batak",
  seoTitle: "Estrategia de Batak: trucos para pujar y jugar | GameLake",
  description:
    "Trucos de Batak que funcionan: cuenta tus bazas antes de pujar, elige bien el triunfo, sube la subasta con cabeza, hunde al que puja y juega en parejas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Un buen Batak empieza con una cuenta honesta de bazas: cuenta una baza por cada **as**, por cada **rey con el as o con otra carta al lado**, por cada **triunfo alto**, y una más por **cada triunfo a partir del sexto**. Puja solo lo que puedas contar y elige como triunfo el palo con **más cartas y las más altas**. Cuando otro gana la subasta, **juega con los demás para hundirlo**: guarda tus ases para sus palos y falla sus cartas ganadoras.",
  sections: [
    {
      heading: "1. Cuenta tus bazas antes de pujar",
      blocks: [
        {
          type: "p",
          text: "Imagina tu mejor palo como triunfo y cuenta las cartas que ganarán casi seguro:",
        },
        {
          type: "table",
          head: ["Cartas", "Bazas"],
          rows: [
            ["Un as fuera del triunfo", "1"],
            ["Un rey con el as, o con una carta más", "1 (con el as), ½ aprox. (protegido)"],
            ["As, rey y reina de triunfo", "1 cada uno"],
            ["Cada triunfo a partir del sexto", "1"],
            ["Un fallo (ninguna carta) en un palo", "1 aprox., si te sobran triunfos"],
          ],
          caption: "Una cuenta aproximada de bazas en el Batak. Redondea hacia abajo.",
        },
        {
          type: "tip",
          text: "Hundirte te cuesta toda la puja, mientras que una puja prudente que superas sigue sumando cada baza que haces. En caso de duda, puja una menos.",
        },
      ],
    },
    {
      heading: "2. Elige el triunfo por largo y luego por fuerza",
      blocks: [
        {
          type: "p",
          text: "Seis triunfos pequeños suelen ser mejores que cuatro grandes: con un palo largo sigues fallando mucho después de que los demás se queden sin él. Si dos palos son igual de largos, elige el de cartas más altas. Y recuerda que los demás tienen que fallar cuando no pueden seguir el palo, así que un triunfo largo también los obliga a gastar sus propios triunfos.",
        },
      ],
    },
    {
      heading: "3. Aprovecha la regla de subir",
      blocks: [
        {
          type: "p",
          text: "Como los jugadores tienen que subir cuando pueden, salir con una **carta baja** de un palo obliga a los demás a gastar sus cartas altas. En cambio, salir primero con tu **as** deja que todos guarden las suyas. Sal con cartas bajas de tus palos largos para sacar las figuras de los rivales y luego cobra tus cartas ganadoras.",
        },
      ],
    },
    {
      heading: "4. Si ganaste la subasta, saca triunfos pronto",
      blocks: [
        {
          type: "p",
          text: "En cuanto se rompa el triunfo, sal con triunfos para quitar los suyos a los demás. Después, tus ases y reyes de los otros palos quedan a salvo de fallos. Cuenta los triunfos que caen: hay 13, y debes saber cuándo los tuyos son los únicos que quedan.",
        },
      ],
    },
    {
      heading: "5. Si no ganaste la subasta, únanse",
      blocks: [
        {
          type: "p",
          text: "En el Batak con subasta, todos menos quien ganó la puja salen ganando cuando él se hunde. Guarda tus ases para los palos secundarios del que puja, falla sus cartas ganadoras cuando puedas y no salgas con los palos en los que es fuerte. Cada baza que haces es además un punto para ti.",
        },
      ],
    },
    {
      heading: "6. Sube la subasta con cuidado",
      blocks: [
        {
          type: "p",
          text: "Subir en uno la puja de otro le obliga a pujar más alto o a dejártela. Es una buena jugada cuando tu propia cuenta está cerca, y peligrosa cuando no: quien reparte y se ve obligado a quedársela con la mínima a menudo se hunde. Al final de una partida, si vas muy por delante, muchas veces basta con pasar y sumar tus propias bazas.",
        },
      ],
    },
    {
      heading: "7. Batak por parejas: cuenta las dos manos",
      blocks: [
        {
          type: "p",
          text: "En el Batak por parejas tus bazas y las de tu compañero cuentan juntas, así que la puja mínima de 7 es un objetivo de equipo. Escucha la puja de tu compañero: si Hops puja alto, tus ases forman parte de su cuenta. No ganes bazas que tu compañero ya está ganando; juega una carta baja y guarda las altas para después.",
        },
        {
          type: "p",
          text: "Practica todo esto en [el Batak de GameLake](/es/juegos/batak/): **Enséñame** te sugiere una puja, un triunfo o una carta y explica por qué. Para las reglas, consulta [cómo jugar al Batak](/es/guias/como-jugar-batak/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se sabe cuánto pujar en el Batak?",
      "Cuenta los ases, los reyes protegidos, los triunfos altos y una baza por cada triunfo más allá del quinto, y puja ese número o uno menos.",
    ],
    [
      "¿Qué palo conviene elegir de triunfo en el Batak?",
      "Tu palo más largo y, si dos son igual de largos, el que tenga las cartas más altas.",
    ],
    [
      "¿Cómo se hunde al que gana la subasta en el Batak?",
      "Guarda tus ases para sus palos secundarios, falla sus cartas ganadoras cuando no tengas el palo y no salgas con su palo más fuerte.",
    ],
    [
      "¿Es mejor salir con cartas altas o bajas en el Batak?",
      "A menudo con bajas: la regla de subir obliga a los demás a usar sus cartas grandes, y tus cartas altas ganan más tarde.",
    ],
  ],
  related: ["how-to-play-batak", "spades-strategy", "hearts-strategy"],
};

export default article;
