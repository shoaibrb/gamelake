import type { TranslatedArticle } from "../types";

/** A Spanish 4×4 mini: TAL / UVAS / SEDA / SOL across, TUS / AVES / LADO / SAL down. */
const mini = ["TAL#", "UVAS", "SEDA", "#SOL"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "como-hacer-un-crucigrama",
  game: "crossword",
  title: "Cómo hacer un crucigrama: guía para principiantes",
  seoTitle: "Cómo hacer un crucigrama: guía para principiantes | GameLake",
  description:
    "Cómo se hace un crucigrama: la cuadrícula numerada, horizontales y verticales, los tipos de definiciones, abreviaturas y un método paso a paso.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para hacer un crucigrama, lee una definición, cuenta las casillas de su respuesta y escribe una letra por casilla, en **horizontal** (de izquierda a derecha) o en **vertical** (de arriba abajo) desde la casilla numerada. Empieza por las definiciones que tengas más claras, sobre todo las de **completar la frase** y las palabras cortas, y usa las letras que te dan para resolver las definiciones que las cruzan.",
  sections: [
    {
      heading: "Cómo funciona la cuadrícula de un crucigrama",
      blocks: [
        {
          type: "ul",
          items: [
            "Cada **casilla blanca** lleva una letra. Las **casillas negras** (o los huecos) separan las palabras.",
            "Los **números** marcan la primera casilla de cada respuesta. La lista de definiciones se divide en **Horizontales** y **Verticales**, y cada definición empieza con el número de su primera casilla.",
            "Las respuestas **horizontales** se leen de izquierda a derecha; las **verticales**, de arriba abajo. Nunca van al revés ni en diagonal.",
            "**Casi todas las casillas pertenecen a dos respuestas**, una horizontal y una vertical. Ese es el corazón del juego: cada respuesta que aciertas te da letras de las respuestas que la cruzan.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[A-ZÑ]/g, ".")),
                blocks: true,
              },
              alt: "Una cuadrícula de crucigrama vacía de 4 por 4 con casillas negras en las esquinas superior derecha e inferior izquierda. Las casillas llevan los números 1, 2 y 3 en la fila de arriba, 4 y 5 en la segunda fila, 6 al principio de la tercera fila y 7 al principio de la fila de abajo.",
              caption:
                "La cuadrícula vacía: un número marca dónde empieza cada respuesta.",
            },
            {
              diagram: { kind: "crossword", rows: mini, blocks: true },
              alt: "La misma cuadrícula resuelta. Horizontales: TAL, UVAS, SEDA, SOL. Verticales: TUS, AVES, LADO, SAL.",
              caption: "Resuelto. La casilla 1 empieza el 1 horizontal y el 1 vertical.",
            },
          ],
        },
        {
          type: "table",
          head: ["Horizontales", "Verticales"],
          rows: [
            ["**1** \"___ vez llueva mañana\" (3)", "**1** \"Lávate ___ manos\" (3)"],
            ["**4** Frutas que crecen en racimos (4)", "**2** Animales con plumas (4)"],
            ["**6** Tela suave que fabrica un gusano (4)", "**3** Costado de algo (4)"],
            [
              "**7** Estrella que nos da luz (3)",
              "**5** Condimento blanco del mar (3)",
            ],
          ],
          caption:
            "Las definiciones del minicrucigrama de arriba. El número entre paréntesis es la longitud de la respuesta.",
        },
        {
          type: "p",
          text: "Fíjate en cómo funcionan los números. La casilla 1 empieza una respuesta horizontal y otra vertical, así que lleva un solo número para las dos. La casilla 5 solo empieza una vertical, y la 4 solo una horizontal. Los números simplemente siguen el orden de lectura, de izquierda a derecha y de arriba abajo.",
        },
      ],
    },
    {
      heading: "Un método paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "**Lee todas las definiciones una vez** sin pararte. Escribe cualquier respuesta que sepas enseguida.",
            "**Empieza por las de completar la frase.** Definiciones como \"Estrellita, ¿dónde ___?\" son la entrada más fácil.",
            "**Cuenta las casillas.** La longitud descarta casi todas las respuestas equivocadas. Si \"Gran felino con rayas\" tiene cinco casillas, es TIGRE, no LEÓN.",
            "**Trabaja desde las letras que tienes.** Ve a las definiciones que cruzan tus primeras respuestas. Una palabra con dos o tres letras puestas es mucho más fácil.",
            "**Escribe las suposiciones con suavidad** (a lápiz en papel). Si las palabras que cruzan no encajan, replantéate una de ellas.",
            "**Deja las definiciones más difíciles para el final** y vuelve a ellas luego. Una mirada nueva, y unas cuantas letras cruzadas más, a menudo las hacen evidentes.",
          ],
        },
      ],
    },
    {
      heading: "Los principales tipos de definiciones",
      blocks: [
        {
          type: "table",
          head: ["Tipo de definición", "Ejemplo", "Respuesta"],
          rows: [
            ["Definición directa", "Ave que hace cuac", "PATO"],
            ["Completar la frase", "\"Estrellita, ¿dónde ___?\"", "ESTAS"],
            ["Abreviatura", "Señor, abreviado", "SR"],
            ["Plural", "Frutas que crecen en racimos", "UVAS"],
            ["Pasado", "Fue a toda prisa", "CORRIO"],
            ["Juego de palabras (con ?)", "¿Tiene teclas pero ninguna cerradura?", "PIANO"],
            ["Palabra extranjera", "Amigo, en París", "AMI"],
          ],
          caption:
            "Como en la mayoría de crucigramas en español, las tildes no se escriben en la cuadrícula: ESTÁS va como ESTAS y CORRIÓ como CORRIO.",
        },
        {
          type: "p",
          text: "La regla de oro: **la respuesta concuerda con la gramática de la definición**. Una definición en plural tiene una respuesta en plural, una en femenino tiene una respuesta en femenino, una en pasado tiene una respuesta en pasado y una que es un adjetivo tiene por respuesta un adjetivo. Si pudieras cambiar la definición por la respuesta en una frase, probablemente has acertado.",
        },
      ],
    },
    {
      heading: "Señales escondidas en la definición",
      blocks: [
        {
          type: "ul",
          items: [
            "**\"abreviado\", \"en breve\" o \"abrev.\"** significa que la respuesta también va abreviada: \"Señora, abreviado\" es SRA.",
            "**Un signo de interrogación** avisa de un juego de palabras o de un sentido inesperado. No lo leas al pie de la letra.",
            "**Las comillas** alrededor de una definición significan que la respuesta es algo que se dice: \"¡Hasta luego!\" podría ser ADIOS.",
            "**\"en París\", \"en Londres\"** y parecidas piden una palabra en ese idioma.",
            "**\"por ejemplo\" o \"como el gorrión\"** significa que la definición es un ejemplo y la respuesta es el grupo: \"El gorrión, por ejemplo\" es AVE.",
          ],
        },
      ],
    },
    {
      heading: "Respuestas cortas que todo aficionado aprende",
      blocks: [
        {
          type: "p",
          text: "Las palabras cortas llenas de vocales son muy útiles para quien hace crucigramas, así que salen una y otra vez. Apréndetelas y las esquinas de muchas cuadrículas se resolverán solas:",
        },
        {
          type: "table",
          head: ["Definición", "Respuesta"],
          rows: [
            ["Periodo largo de tiempo", "ERA"],
            ["Altar", "ARA"],
            ["Asidero de una taza", "ASA"],
            ["Metal precioso amarillo", "ORO"],
            ["Parte del ave que sirve para volar", "ALA"],
            ["Nombre de la letra N", "ENE"],
            ["La ___ Mayor, constelación", "OSA"],
            ["Río de Egipto", "NILO"],
          ],
        },
      ],
    },
    {
      heading: "El minicrucigrama diario de GameLake",
      blocks: [
        {
          type: "p",
          text: "El crucigrama de GameLake es un minicrucigrama sencillo de forma libre: las palabras se cruzan en una cuadrícula abierta, y las definiciones son directas, sin trucos crípticos. Así se juega:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossword",
            rows: [
              "##TIGRE",
              "####A##",
              "##MAR##",
              "##.#S##",
              "##.#A##",
              "##.####",
            ],
            active: ["2,2", "3,2", "4,2", "5,2"],
            cursor: "3,2",
            wrong: ["3,4"],
          },
          alt: "Una cuadrícula de crucigrama de forma libre. TIGRE va en horizontal arriba y MAR en horizontal en el centro. Las casillas del 3 vertical, que empieza en la M de MAR, están coloreadas, con su segunda casilla seleccionada. En el 2 vertical se han escrito las letras G, A, R, S, A, y la S está marcada en rojo como incorrecta.",
          caption:
            "El 3 vertical (\"Mueble para comer\") está seleccionado, y la M de MAR ya está puesta. Comprobar ha marcado la S del 2 vertical: el ave zancuda que pesca es la GARZA, con Z.",
        },
        {
          type: "ul",
          items: [
            "**Toca una casilla y escribe.** Vuelve a tocar la misma casilla para cambiar entre horizontal y vertical. La definición activa aparece encima del teclado.",
            "**Pasa de una definición a otra** con las flechas junto a la definición, o con Tab y Enter en el teclado.",
            "**Comprobar** marca en rojo las letras incorrectas sin darte la respuesta. Úsalo antes que Revelar.",
            "**Revelar** pone una letra correcta. Tienes tres por crucigrama.",
            "**Tamaños:** Fácil mete 5 palabras en una cuadrícula de hasta 7×7, Medio 8 palabras hasta 9×9 y Difícil 12 palabras hasta 11×11. El **Diario** es un crucigrama Medio, igual para todos, que cambia a medianoche.",
            "**Estrellas:** tres si lo resuelves sin revelar nada dentro del tiempo par (1:30 en Fácil, 3:20 en Medio y 6:00 en Difícil); dos si revelas como mucho dos letras y tardas menos del doble del tiempo par.",
          ],
        },
        {
          type: "p",
          text: "Las definiciones se escriben por separado para cada uno de los seis idiomas de GameLake, así que el crucigrama en español es un pasatiempo propio, no una traducción.",
        },
      ],
    },
    {
      heading: "De dónde vienen los crucigramas",
      blocks: [
        {
          type: "p",
          text: "El primer crucigrama se suele atribuir a **Arthur Wynne**, cuyo pasatiempo en forma de rombo \"Word-Cross\" apareció en el periódico New York World el **21 de diciembre de 1913**. Los crucigramas se extendieron rápidamente por los periódicos en los años veinte y desde entonces son un hábito diario para millones de personas.",
        },
        {
          type: "p",
          text: "¿Te gustan los pasatiempos de palabras? Prueba después nuestros [trucos para la sopa de letras](/es/guias/trucos-sopa-de-letras/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se lee un crucigrama?",
      "Cada definición tiene un número que coincide con una casilla numerada de la cuadrícula. Las respuestas horizontales van de izquierda a derecha desde esa casilla, y las verticales de arriba abajo.",
    ],
    [
      "¿Por dónde debe empezar un principiante un crucigrama?",
      "Por las definiciones de completar la frase y las respuestas cortas de las que estés seguro. Sus letras te ayudan luego con las definiciones que las cruzan.",
    ],
    [
      "¿Qué significa un signo de interrogación al final de una definición?",
      "Que la definición es juguetona: un juego de palabras o un sentido inesperado. No la tomes al pie de la letra.",
    ],
    [
      "¿Qué significa abrev. en una definición de crucigrama?",
      "Significa abreviatura: la respuesta es una forma abreviada, como SR para señor. \"Abreviado\" y \"en breve\" significan lo mismo.",
    ],
    [
      "¿Hay un crucigrama diario gratis en GameLake?",
      "Sí. El minicrucigrama Diario es gratis, cambia a medianoche y es el mismo para todos los jugadores. También puedes jugar crucigramas ilimitados en Fácil, Medio y Difícil.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
