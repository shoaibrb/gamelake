import type { TranslatedArticle } from "../types";

/**
 * A real Spanish Hard puzzle made with GameLake's own generator
 * (src/games/wordsearch/engine.ts, theme "Vida en el lago", seed 12).
 */
const grid = [
  "SSIHSNENUFAR",
  "PCVNECFOODAD",
  "AZRAGEANCEVI",
  "NUTRIABSNNSL",
  "TDOOAKASTLUE",
  "NAEIAEIAAOUJ",
  "ATNTKCAORRRM",
  "CCANGREJONIM",
  "TSOOLLTTIAAA",
  "CAGUTROTNEÑA",
  "AAORIOALLIRO",
  "RANACSLEBTAL",
];

const article: TranslatedArticle = {
  source: "how-to-find-words-in-a-word-search",
  slug: "trucos-sopa-de-letras",
  game: "wordsearch",
  title: "Cómo encontrar palabras en una sopa de letras rápido",
  seoTitle: "Trucos para la sopa de letras: encuentra palabras | GameLake",
  description:
    "Trucos de sopa de letras: busca la letra más rara y las dobles como LL y RR, recorre fila a fila, las largas primero y mira las 8 direcciones.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para encontrar palabras rápido en una sopa de letras, no leas la cuadrícula letra a letra para cada palabra. Elige la **letra más rara** de la palabra (como Z, J, Ñ, K o X) o una **pareja llamativa**, como LL o RR, búscala por la cuadrícula y luego mira las **ocho direcciones** alrededor de cada coincidencia. Busca primero las palabras largas y tacha cada palabra en cuanto la encuentres.",
  sections: [
    {
      heading: "Primero, sabe en qué direcciones pueden ir las palabras",
      blocks: [
        {
          type: "p",
          text: "Una palabra escondida siempre es una línea recta de letras seguidas, pero esa línea puede apuntar en ocho direcciones: horizontal, vertical, las dos diagonales y las cuatro al revés. Cuántas usa una sopa de letras decide lo difícil que es, así que compruébalo antes de empezar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: ["SSIHS", "PCVNE", "AZRAG", "NUTRI", "TDOOA"],
            compass: "2,2",
          },
          alt: "Un bloque de 5 por 5 letras con ocho flechas que salen de la letra central: arriba, abajo, izquierda, derecha y las cuatro diagonales.",
          caption: "Desde cualquier letra, una palabra puede ir hasta en ocho direcciones.",
        },
        {
          type: "table",
          head: ["Nivel de GameLake", "Cuadrícula", "Palabras", "Direcciones"],
          rows: [
            ["Fácil", "8×8", "6", "Horizontal y vertical"],
            [
              "Medio (y el Diario)",
              "10×10",
              "8",
              "Horizontal, vertical y en diagonal hacia abajo a la derecha y hacia arriba a la derecha",
            ],
            ["Difícil", "12×12", "11", "Las ocho, también al revés"],
          ],
        },
      ],
    },
    {
      heading: "Truco 1: empieza por la letra más rara",
      blocks: [
        {
          type: "p",
          text: "Buscar la primera letra es lento cuando es una letra común como la A, la E o la O, porque aparece por todas partes. En lugar de eso, busca la **letra menos común de la palabra**. En español, letras como Ñ, J, Z, X, K, W, Q e Y aparecen mucho menos, así que solo hay unos pocos sitios que mirar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            focus: ["2,1"],
            found: [["2,4", "2,0"]],
          },
          alt: "Una sopa de letras de 12 por 12. Solo hay una Z en toda la cuadrícula, rodeada en dorado, y la palabra GARZA está resaltada en la fila, escrita de derecha a izquierda hasta ella.",
          caption:
            "¿Buscas GARZA? Solo hay una Z en esta cuadrícula, así que GARZA tiene que pasar por ahí. Va al revés, de derecha a izquierda.",
        },
        {
          type: "p",
          text: "Cuando hayas encontrado la letra rara, mira sus ocho vecinas buscando la letra que va después (o antes) en la palabra, y sigue esa línea. Dos letras seguidas que coinciden te dan la dirección; lo demás es solo comprobar.",
        },
      ],
    },
    {
      heading: "Truco 2: busca parejas de letras y letras dobles",
      blocks: [
        {
          type: "p",
          text: "Si una palabra no tiene ninguna letra rara, busca una pareja. Las **letras dobles** saltan a la vista: la LL de ORILLA o de CABALLO, la RR de PERRO. Las parejas poco habituales también sirven, como QU, CH o GU. Tu vista encuentra dos letras juntas mucho más deprisa que una letra entre 144.",
        },
        {
          type: "tip",
          text: "Cuidado con los señuelos. Las letras de relleno son aleatorias, así que una pareja puede aparecer por casualidad (en esta cuadrícula hay una LL suelta en la fila 9, además de la de ORILLA). Comprueba siempre la palabra entera antes de seleccionarla.",
        },
      ],
    },
    {
      heading: "Truco 3: recorre la cuadrícula en orden",
      blocks: [
        {
          type: "p",
          text: "Mirar al azar hace que vuelvas a los mismos sitios una y otra vez. Mejor recórrela: pasa la vista (o un dedo) por cada fila de izquierda a derecha y de arriba abajo, buscando solo una letra o pareja. Luego recorre las columnas de arriba abajo para encontrar las palabras verticales. Parece más lento, pero no te saltas ningún sitio.",
        },
        {
          type: "p",
          text: "Una versión más rápida para jugadores con experiencia: ten en la cabeza **toda la lista de palabras** mientras recorres la cuadrícula y para cada vez que veas la letra rara de cualquiera de ellas.",
        },
      ],
    },
    {
      heading: "Truco 4: busca primero las palabras largas",
      blocks: [
        {
          type: "p",
          text: "Una palabra larga tiene muchos menos sitios donde caber, y casi siempre tiene al menos una letra llamativa. Encontrarla pronto también ayuda después: sus letras suelen compartirse con palabras más cortas que la cruzan, y cuando las largas ya están marcadas, la cuadrícula parece menos llena. Deja para el final las palabras de tres y cuatro letras.",
        },
      ],
    },
    {
      heading: "Truco 5: lee al revés las palabras al revés",
      blocks: [
        {
          type: "p",
          text: "En Difícil, las palabras pueden ir de derecha a izquierda y de abajo arriba. Tu cerebro está entrenado para leer de izquierda a derecha, así que una palabra al revés es fácil de pasar por alto. Dos trucos ayudan:",
        },
        {
          type: "ul",
          items: [
            "Deletrea la palabra al revés en tu cabeza (TORTUGA se convierte en AGUTROT) y busca eso en las filas. En esta cuadrícula está en la fila 10.",
            "Usa la **última** letra como punto de partida: si una palabra termina en una letra poco común, búscala y lee hacia atrás desde ahí.",
          ],
        },
      ],
    },
    {
      heading: "Truco 6: tacha las palabras sobre la marcha",
      blocks: [
        {
          type: "p",
          text: "Marca cada palabra que encuentres, en la cuadrícula y en la lista, para no buscarla nunca dos veces. En GameLake, las palabras encontradas se rodean con un rotulador y se tachan de la lista automáticamente. Los círculos también muestran qué letras ya están usadas, lo que te ayuda a ver los huecos donde se esconden las últimas palabras.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            found: [
              ["7,1", "7,8"],
              ["0,5", "0,11"],
              ["9,7", "9,1"],
              ["10,11", "10,6"],
              ["1,5", "6,10"],
              ["3,0", "3,5"],
              ["2,4", "2,0"],
              ["6,5", "2,9"],
              ["5,11", "1,7"],
              ["2,11", "5,8"],
              ["11,0", "11,3"],
            ],
          },
          alt: "La misma cuadrícula de 12 por 12 con las 11 palabras resaltadas en distintos colores: CANGREJO, NENUFAR, TORTUGA, ORILLA, CASTOR, NUTRIA, GARZA, CISNE, JUNCO, ISLA y RANA, en horizontal, en vertical, en diagonal y al revés.",
          caption:
            "Resuelta: CANGREJO, NENUFAR, TORTUGA, ORILLA, CASTOR, NUTRIA, GARZA, CISNE, JUNCO, ISLA y RANA. Cinco de ellas van al revés.",
        },
      ],
    },
    {
      heading: "Cuando te atascas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cambia de truco.** Si la primera letra no te funciona, pasa a la letra más rara o a una pareja.",
            "**Revisa las direcciones que estabas ignorando**, normalmente las de al revés y las diagonales.",
            "**Aparta la vista un momento.** Una mirada nueva suele encontrar una palabra que habías pasado de largo.",
            "**Usa una pista.** GameLake te da tres por sopa de letras; cada una señala la primera letra de una palabra que todavía no has encontrado.",
          ],
        },
        {
          type: "p",
          text: "La velocidad cuenta para las estrellas. Consigues tres estrellas si terminas **sin pistas** dentro del tiempo par (1 minuto y medio en Fácil, 3 en Medio y 5 en Difícil), y dos estrellas si terminas en menos del doble del tiempo par.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la forma más rápida de resolver una sopa de letras?",
      "Busca la letra más rara de cada palabra o una letra doble en lugar de su primera letra, mira las ocho direcciones alrededor de cada coincidencia y busca primero las palabras largas.",
    ],
    [
      "¿En qué direcciones pueden ir las palabras en una sopa de letras?",
      "En horizontal, en vertical y en diagonal, y en las más difíciles también al revés en cualquiera de esas direcciones: ocho en total. En GameLake, Fácil usa horizontal y vertical, Medio añade dos diagonales y Difícil usa las ocho.",
    ],
    [
      "¿Hay que buscar la primera letra de una palabra?",
      "Solo si es una letra poco común. Las letras comunes como la A, la E o la O aparecen por toda la cuadrícula, así que una letra rara o una pareja de letras se encuentra antes.",
    ],
    [
      "¿Las palabras se pueden cruzar en una sopa de letras?",
      "Sí. Dos palabras pueden compartir una letra donde se cruzan, así que una letra ya marcada todavía puede pertenecer a otra palabra.",
    ],
    [
      "¿Cómo funcionan las pistas en la sopa de letras de GameLake?",
      "Tienes tres pistas por sopa de letras. Cada una rodea la primera letra de una palabra que todavía no has encontrado. Para las tres estrellas hay que terminar sin pistas.",
    ],
  ],
  related: [
    "word-search-for-kids",
    "how-to-do-a-crossword-puzzle",
    "best-starting-words",
  ],
};

export default article;
