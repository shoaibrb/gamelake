import type { TranslatedArticle } from "../types";

/*
 * Written for the Spanish game, not translated: every number, word and example below was
 * worked out from src/games/wordguess/words/es.answers.json (497 answers) and es.valid.json
 * (6,796 allowed guesses), colouring guesses with the game's own scoring rule (engine.ts).
 */

const article: TranslatedArticle = {
  source: "best-starting-words",
  slug: "mejores-palabras-para-empezar",
  game: "wordguess",
  title: "Las mejores palabras para empezar en los juegos de 5 letras",
  seoTitle: "Las mejores palabras para empezar | GameLake",
  description:
    "Las mejores primeras palabras, probadas con las 497 respuestas en español: letras frecuentes, segunda palabra, letras repetidas y colores.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Las mejores palabras para empezar usan cinco letras distintas y frecuentes. En la lista de 497 respuestas en español de Adivina la palabra, las letras más comunes son A, O, R, E, L, I, N y T, y primeras palabras hechas con ellas, como **CARNE**, **NACER**, **CALOR** y **SERIO**, dejan solo unas 14 respuestas posibles de media. No repitas letras en el primer intento y luego prueba cinco letras nuevas, por ejemplo CARNE seguida de LISTO.",
  sections: [
    {
      heading: "Qué significan los colores",
      blocks: [
        {
          type: "p",
          text: "Después de cada intento, cada casilla cambia de color para darte una pista sobre esa letra. En Adivina la palabra de GameLake:",
        },
        {
          type: "ul",
          items: [
            "**Verde**: la letra correcta en el sitio correcto.",
            "**Ocre con un puntito**: la letra está en la palabra, pero en otro sitio.",
            "**Gris**: la letra no está en la palabra (o no tantas veces como la escribiste).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "wordguess", cafe: true, answer: "PERLA", guesses: ["CARNE"] },
          alt: "El intento CARNE. La C es gris, la A ocre, la R verde, la N gris y la E ocre.",
          caption:
            "La respuesta es PERLA. La R está en su sitio (verde), la A y la E están en la palabra pero en otro sitio (ocre), y la C y la N no están.",
        },
        {
          type: "p",
          text: "Si estás acostumbrado a juegos diarios de palabras como Wordle, los colores funcionan igual: el verde marca el sitio correcto y el ocre hace el papel del amarillo. El punto de las casillas ocres hace que nunca dependas solo del color. Dos detalles del juego en español: las tildes no cuentan (ÁRBOL se escribe ARBOL), pero la Ñ es una letra propia.",
        },
      ],
    },
    {
      heading: "¿Qué letras son más frecuentes?",
      blocks: [
        {
          type: "p",
          text: "Un primer intento sirve sobre todo para probar letras, así que contamos en cuántas de las **497 respuestas** de la lista en español de Adivina la palabra aparece cada letra al menos una vez. Las vocales A y O mandan, y la R está casi en la mitad de las palabras:",
        },
        {
          type: "table",
          head: ["Letra", "Respuestas que la tienen", "Porcentaje"],
          rows: [
            ["A", "301", "60,6 %"],
            ["O", "266", "53,5 %"],
            ["R", "236", "47,5 %"],
            ["E", "191", "38,4 %"],
            ["L", "138", "27,8 %"],
            ["I", "129", "26,0 %"],
            ["N", "121", "24,3 %"],
            ["T", "116", "23,3 %"],
            ["C", "113", "22,7 %"],
            ["U", "93", "18,7 %"],
          ],
          caption: "Las diez letras más frecuentes en las respuestas de Adivina la palabra en español.",
        },
        {
          type: "p",
          text: "En el otro extremo, **X, Q e Y** aparecen cada una en 4 respuestas o menos (menos del 1 %), y la **Ñ** solo en 8, así que no merece la pena gastar una casilla en ellas al principio. La S, tan útil en inglés, aquí está en solo el 17 % de las respuestas. La posición también importa: **C** empieza el 14 % de las respuestas y **P** el 11 %, mientras que **O** termina el 31 %, **A** el 25 % y **R** el 19 %, gracias a los verbos en -AR, -ER e -IR.",
        },
      ],
    },
    {
      heading: "Las mejores palabras para empezar, probadas",
      blocks: [
        {
          type: "p",
          text: "Las letras frecuentes son una buena regla general, pero la prueba de verdad es cuánto reduce la lista una palabra. Para cada palabra inicial, la coloreamos contra cada una de las 497 respuestas, exactamente como hace el juego, y contamos cuántas respuestas seguirían encajando con esos colores. La media es cuántas palabras te quedarían normalmente después de tu primer intento.",
        },
        {
          type: "table",
          head: ["Primer intento", "Respuestas que quedan de media", "Peor caso"],
          rows: [
            ["**CARNE**", "13,6", "38"],
            ["**NACER**", "13,6", "29"],
            ["**CALOR**", "13,8", "42"],
            ["**SERIO**", "14,1", "37"],
            ["CORTE", "14,4", "37"],
            ["LETRA", "14,6", "46"],
            ["TAREA", "14,6", "40"],
            ["CLARO", "17,1", "44"],
            ["AUDIO", "31,5", "82"],
          ],
          caption:
            "Cuanto más bajo, mejor. Calculado con las 497 respuestas de la lista en español de Adivina la palabra.",
        },
        {
          type: "p",
          text: "Cualquier palabra de la parte de arriba de la tabla es una gran elección. Entre las 6796 palabras que el juego acepta, algunas palabras raras lo hacen algo mejor, como CAREO (11,3) o RALEO (11,5), pero nunca son la respuesta y cuesta recordarlas, así que CARNE y NACER te dan casi la misma información y además una pequeña posibilidad de ganar a la primera.",
        },
        {
          type: "tip",
          text: "**¿Y una palabra con muchas vocales?** AUDIO prueba cuatro vocales, pero deja más del doble de respuestas que CARNE, porque la U y la D son mucho menos frecuentes que la R, la N o la C, y casi todas las palabras tienen solo dos o tres vocales. Las vocales las encuentras enseguida con CARNE; son las consonantes las que de verdad dividen la lista.",
        },
      ],
    },
    {
      heading: "Una buena segunda palabra",
      blocks: [
        {
          type: "p",
          text: "Si tu primer intento sale casi todo gris, no gastes el segundo repitiendo esas letras. Una segunda palabra con **cinco letras frecuentes nuevas** prueba diez letras en dos intentos, y la pareja adecuada deja menos de dos respuestas de media:",
        },
        {
          type: "table",
          head: ["Los dos primeros intentos", "Respuestas que quedan de media"],
          rows: [
            ["CARNE y luego LISTO", "1,71"],
            ["CALOR y luego TENIS", "1,70"],
            ["NACER y luego LISTO", "1,69"],
          ],
        },
        {
          type: "p",
          text: "Si tu primer intento ya ha encendido dos o tres casillas, normalmente es mejor probar una palabra que encaje con esas pistas. Pero cuando quedan pocas respuestas, una palabra que pruebe las letras en las que se diferencian puede ser más rápida, aunque no pueda ser la respuesta:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess", cafe: true,
            answer: "MUCHO",
            guesses: ["CARNE", "LISTO", "MUCHO"],
            blank: 3,
          },
          alt: "Tres intentos. CARNE: la C ocre y el resto gris. LISTO: la O verde y el resto gris. MUCHO: las cinco casillas verdes.",
          caption:
            "CARNE encuentra una C fuera de la primera casilla y deja cuatro respuestas: MUCHO, DICHO, DISCO y SOCIO. La O final de LISTO, sin I ni S, descarta todas menos MUCHO.",
        },
      ],
    },
    {
      heading: "¿Se pueden repetir letras?",
      blocks: [
        {
          type: "p",
          text: "Sí, y en español muchísimo. **179 de las 497 respuestas (36,0 %)** tienen al menos una letra dos veces, como CARTA, ENTRE, CALLE y PERRO; la A es la que más se repite, en 70 respuestas. Por eso una letra repetida es un mal primer intento (solo prueba cuatro letras), pero vale la pena tenerla en cuenta más adelante, cuando tus pistas encajen con una palabra como CALLE.",
        },
        {
          type: "p",
          text: "Las letras dobles se colorean de una en una. Primero cuentan las letras en su sitio, y cada copia de más solo se enciende si a la respuesta todavía le queda otra igual:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "SOBRE",
                guesses: ["ENTRE"],
              },
              alt: "El intento ENTRE contra la respuesta SOBRE: la primera E, la N y la T grises; la R y la última E verdes.",
              caption:
                "Respuesta SOBRE: tiene una sola E, así que solo se enciende la E que está en su sitio.",
            },
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "DONDE",
                guesses: ["DESDE"],
              },
              alt: "El intento DESDE contra la respuesta DONDE: la primera D verde, la E y la S grises, la segunda D y la última E verdes.",
              caption: "Respuesta DONDE: tiene dos D, así que se encienden las dos.",
            },
          ],
        },
      ],
    },
    {
      heading: "Un plan sencillo para cada partida",
      blocks: [
        {
          type: "ol",
          items: [
            "Empieza con una palabra fuerte como CARNE, NACER, CALOR o SERIO, y usa siempre la misma para aprender sus patrones.",
            "Si te ha salido un color o ninguno, juega después cinco letras nuevas (LISTO, TENIS o parecidas).",
            "Cuando tengas dos o tres pistas, prueba solo palabras que encajen con todas.",
            "Piensa en la posición: la C y la P suelen ir al principio; la O, la A y la R, al final.",
            "¿Dudas entre unas pocas palabras? Elige una que además pruebe una letra que descarte a las demás.",
            "Acuérdate de las letras dobles. Si nada encaja, prueba una palabra con una letra repetida, sobre todo la A.",
          ],
        },
      ],
    },
    {
      heading: "Diario, modo Difícil y Enséñame en GameLake",
      blocks: [
        {
          type: "p",
          text: "La palabra **Diaria** es la misma para todos los que juegan en el mismo idioma y cambia a medianoche, en tu hora local. Recorre toda la lista de respuestas en un orden barajado fijo, así que una palabra no vuelve a salir hasta que se han usado las 497. **Fácil**, **Medio** y **Difícil** son partidas de práctica que puedes repetir tantas veces como quieras: Fácil elige entre el tercio de palabras más comunes y te deja revelar una letra, y Difícil te obliga a dejar cada letra verde en su sitio y a volver a usar cada letra ocre. En el modo Difícil, una segunda palabra con cinco letras nuevas solo se permite si tu primer intento salió todo gris.",
        },
        {
          type: "p",
          text: "En Fácil y Medio, **Enséñame** te dice lo que ya sabes y te sugiere una palabra que encaja con todas las pistas y prueba las letras nuevas más útiles. Sin ninguna pista todavía, su sugerencia es CLARO, una palabra muy común que también deja pocas respuestas (17,1 de media).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor palabra para empezar en un juego de 5 letras en español?",
      "Una palabra con cinco letras distintas y frecuentes. Probadas con las respuestas de Adivina la palabra, CARNE, NACER, CALOR y SERIO son las mejores, y dejan de media unas 14 de las 497 respuestas posibles.",
    ],
    [
      "¿La respuesta puede tener la misma letra dos veces?",
      "Sí. Más de 1 de cada 3 respuestas de Adivina la palabra en español tienen una letra repetida, como CARTA o CALLE. Una letra solo se enciende tantas veces como aparece en la respuesta.",
    ],
    [
      "¿Qué significan los colores en Adivina la palabra?",
      "Verde significa la letra correcta en su sitio. Ocre con un puntito significa que la letra está en la palabra pero en otro sitio. Gris significa que no está en la palabra.",
    ],
    [
      "¿AUDIO es una buena palabra para empezar?",
      "No es la mejor. Encuentra vocales, pero deja unas 31 respuestas de media, frente a unas 14 con CARNE o NACER, porque consonantes frecuentes como la R, la N y la C dividen mejor la lista.",
    ],
    [
      "¿Hay que poner tildes?",
      "No. Las tildes no cuentan, así que ÁRBOL se escribe ARBOL. La Ñ, en cambio, es una letra distinta de la N.",
    ],
    [
      "¿Se repite la palabra Diaria?",
      "No en mucho tiempo. El Diario recorre las 497 respuestas en un orden barajado fijo, una al día, antes de que vuelva a salir ninguna.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
  ],
};

export default article;
