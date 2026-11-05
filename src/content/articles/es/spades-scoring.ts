import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-scoring",
  slug: "puntuacion-spades",
  game: "spades",
  title: "La puntuación de Spades: apuestas, sobras y Nil",
  seoTitle: "Puntuación de Spades: apuestas, sobras y Nil | GameLake",
  description:
    "Cómo se puntúa en Spades: 10 puntos por baza apostada, 1 por sobra, la penalización de 100 por 10 sobras, Nil y Nil a ciegas, con ejemplos de cada caso.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "En Spades, un equipo que hace al menos las bazas que apostó gana **10 puntos por baza apostada**, más **1 punto por cada baza de más** (una sobra). Un equipo que hace menos bazas de las apostadas **pierde 10 puntos por baza apostada**. Cada **10 sobras cuestan 100 puntos**. Un **Nil** cumplido vale +100 y uno fallado −100; el Nil a ciegas lo duplica a 200.",
  sections: [
    {
      heading: "El contrato: las dos apuestas del equipo sumadas",
      blocks: [
        {
          type: "p",
          text: "Spades se puntúa por equipos, no por jugadores. Antes de jugar, cada uno apuesta un número de bazas y las dos apuestas de la pareja se suman en el **contrato** del equipo. Si tú apuestas 4 y tu pareja 3, tu equipo debe hacer al menos 7 de las 13 bazas. Da igual cuál de los dos las haga.",
        },
        {
          type: "p",
          text: "La única excepción es el Nil, que se puntúa aparte (lo verás más abajo). Si eres nuevo en el juego, empieza por [cómo jugar a Spades](/es/guias/como-jugar-spades/) y vuelve aquí después.",
        },
      ],
    },
    {
      heading: "Cumplir el contrato",
      blocks: [
        {
          type: "p",
          text: "Si tu equipo hace **al menos** tantas bazas como su contrato, gana **10 puntos por cada baza apostada**. Las bazas por encima del contrato valen **1 punto cada una**. Esas bazas de más se llaman **sobras** y además se apuntan en un contador aparte.",
        },
        {
          type: "table",
          head: ["Contrato", "Bazas hechas", "Puntos", "Sobras añadidas"],
          rows: [
            ["7", "7", "70", "0"],
            ["7", "9", "72", "2"],
            ["4", "8", "44", "4"],
            ["10", "10", "100", "0"],
          ],
          caption: "Contrato cumplido: 10 por baza apostada, 1 por baza de más.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["apuesta 4 → 5", "apuesta 2 → 2", "apuesta 3 → 4", "apuesta 3 → 2"],
          },
          alt: "La mesa verde con la apuesta de cada jugador y las bazas que hizo, como apuesta → bazas: tú apostaste 4 e hiciste 5, Pip apostó 2 e hizo 2, Hops apostó 3 e hizo 4, Shelly apostó 3 e hizo 2.",
          caption: "Tu equipo apostó 7 e hizo 9: 70 puntos y 2 sobras, 72. Pip y Shelly apostaron 5 e hicieron solo 4: −50.",
        },
      ],
    },
    {
      heading: "No cumplir el contrato",
      blocks: [
        {
          type: "p",
          text: "Si tu equipo hace aunque sea una baza menos que su contrato, **pierdes 10 puntos por cada baza apostada**. Las bazas que sí hiciste no puntúan y no cuentan como sobras. Apuesta 8 y haz 7, y tu equipo suma **−80**.",
        },
        {
          type: "tip",
          text: "Quedarse corto por una baza cuesta lo mismo que quedarse corto por cinco, así que cuando el contrato ya está perdido, juega para fastidiar al otro equipo: hazle tragar sobras o impide que cumpla el suyo.",
        },
      ],
    },
    {
      heading: "Las sobras y la penalización de 100",
      blocks: [
        {
          type: "p",
          text: "Cada sobra suma 1 punto, así que unas cuantas bazas de más parecen inofensivas. Pero las sobras se acumulan de una mano a otra y **cada vez que un equipo llega a 10 sobras, pierde 100 puntos** y el contador baja 10. En una hoja de puntos, la última cifra de la puntuación suele mostrar las sobras: 352 son 350 puntos y 2 sobras.",
        },
        {
          type: "table",
          head: ["Mano", "Contrato", "Bazas", "Puntos", "Sobras", "Total"],
          rows: [
            ["1", "6", "9", "+63", "3", "63"],
            ["2", "5", "8", "+53", "6", "116"],
            ["3", "7", "9", "+72", "8", "188"],
            ["4", "4", "7", "+43, −100", "11 → 1", "131"],
          ],
          caption: "Apostar un poco de menos en cada mano: tres sobras en la mano 4 pasan el contador de 10 y cuestan 100 puntos.",
        },
        {
          type: "p",
          text: "Por eso los buenos jugadores **apuestan con precisión** y, cuando el contrato ya está asegurado, pierden a propósito las bazas que quedan. Al final de la partida, colarle sobras al otro equipo (dejar que gane bazas que no quiere) es una táctica de verdad.",
        },
      ],
    },
    {
      heading: "Nil: apostar cero y hacer cero",
      blocks: [
        {
          type: "p",
          text: "Un jugador puede apostar **Nil** y prometer que no ganará ninguna baza. El Nil se puntúa aparte y la apuesta de su pareja pasa a ser todo el contrato del equipo.",
        },
        {
          type: "ul",
          items: [
            "**Nil cumplido** (el jugador de Nil no hizo ninguna baza): **+100**.",
            "**Nil fallado** (hizo una o más): **−100**.",
            "Las bazas que hace el jugador de Nil **no ayudan** al contrato de su pareja. Cuentan como sobras del equipo.",
            "El contrato de la pareja se puntúa normalmente, cumplido o no, además del Nil.",
          ],
        },
        {
          type: "table",
          head: ["Apuestas", "Bazas", "Nil", "Contrato", "Total de la mano"],
          rows: [
            ["Tú Nil, Hops 5", "Tú 0, Hops 6", "+100", "+51", "+151"],
            ["Tú Nil, Hops 5", "Tú 1, Hops 5", "−100", "+50, +1 sobra", "−49"],
            ["Tú Nil, Hops 5", "Tú 0, Hops 4", "+100", "−50", "+50"],
          ],
          caption: "El Nil y el contrato de la pareja se puntúan por separado y luego se suman.",
        },
      ],
    },
    {
      heading: "Nil a ciegas",
      blocks: [
        {
          type: "p",
          text: "Un **Nil a ciegas** se apuesta antes de mirar las cartas. Suma **+200** si el jugador no hace ninguna baza y **−200** si hace alguna. Como es una apuesta tan arriesgada, la mayoría de las mesas solo la permiten a un equipo que va muy por detrás; en GameLake es una opción que puedes activar, disponible cuando tu equipo va **100 puntos o más** por detrás.",
        },
      ],
    },
    {
      heading: "Ganar y perder la partida",
      blocks: [
        {
          type: "ul",
          items: [
            "Gana el primer equipo que llega a **500 puntos** (250 en la partida corta de GameLake).",
            "Si los dos equipos pasan la meta en la misma mano, gana la **puntuación más alta**; un empate exacto juega otra mano.",
            "Un equipo que baja a **−200** pierde la partida en el acto.",
          ],
        },
        {
          type: "p",
          text: "¿Quieres poner en práctica la puntuación? Nuestra [guía de estrategia de Spades](/es/guias/estrategia-spades/) explica cómo contar bazas, evitar sobras y hundir al otro equipo.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántos puntos vale una sobra en Spades?",
      "Un punto cada una. Pero cada 10 sobras que acumula un equipo cuestan 100 puntos, así que normalmente conviene evitarlas.",
    ],
    [
      "¿Qué pasa cuando llegas a 10 sobras en Spades?",
      "Tu equipo pierde 100 puntos y se quitan 10 sobras del contador. Las que pasen de 10 cuentan para la siguiente penalización.",
    ],
    [
      "¿Cuánto vale un Nil en Spades?",
      "100 puntos si el jugador de Nil no hace ninguna baza, menos 100 si hace una o más. Un Nil a ciegas vale 200 en un sentido u otro.",
    ],
    [
      "¿Las bazas del jugador de Nil cuentan para su pareja?",
      "No. No cuentan para el contrato de la pareja; cuentan como sobras del equipo.",
    ],
    [
      "¿Cuánto puntúas si no cumples en Spades?",
      "Menos 10 puntos por cada baza que apostó tu equipo. Las bazas que sí hiciste no puntúan ni cuentan como sobras.",
    ],
    [
      "¿Con cuántos puntos se gana una partida de Spades?",
      "Con 500 en la partida estándar. Un equipo que baja a −200 pierde.",
    ],
  ],
  related: ["how-to-play-spades", "spades-strategy", "how-to-play-hearts"],
};

export default article;
