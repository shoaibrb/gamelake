import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-unscramble-words",
  slug: "como-resolver-palabras-desordenadas",
  game: "scramble",
  title: "Cómo resolver palabras desordenadas: 9 trucos que funcionan",
  seoTitle: "Cómo resolver palabras desordenadas: 9 trucos | GameLake",
  description:
    "Cómo ordenar letras de cabeza: la primera letra, parejas y terminaciones típicas del español, vocales y consonantes, y la pista.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para resolver una palabra desordenada, **busca primero grupos de letras habituales**: parejas como CH, LL, RR y QU, y terminaciones como -CIÓN, -MENTE, -ADO, -ERO o -DAD. Apártalos y prueba las letras que quedan alrededor, **empezando por una primera letra probable**. Separar vocales y consonantes, usar la pista o el tema y **volver a escribir las letras en otro orden** (o en círculo) ayuda a que aparezca la palabra.",
  sections: [
    {
      heading: "1. Aparta las terminaciones",
      blocks: [
        {
          type: "p",
          text: "Muchas palabras largas en español terminan de unas pocas maneras. Si ves las letras de **-CIÓN, -MENTE, -ADO, -IDO, -ERO, -DAD o -ANZA**, apártalas como un bloque. Lo que queda es un pasatiempo mucho más corto.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "NÓICTASE", highlight: [0, 1, 2, 3], slots: "____CIÓN" },
          alt: "Las letras desordenadas N Ó I C T A S E en fichas de color crema, con N, Ó, I y C iluminadas en amarillo. Debajo, la fila de la respuesta termina en C I Ó N y tiene cuatro huecos delante.",
          caption: "C, I, Ó y N forman -CIÓN. Quedan E, S, T y A: ESTA + CIÓN = ESTACIÓN.",
        },
      ],
    },
    {
      heading: "2. Busca letras que van juntas",
      blocks: [
        {
          type: "p",
          text: "Algunas letras casi siempre aparecen juntas. Encontrarlas reduce aún más el pasatiempo:",
        },
        {
          type: "table",
          head: ["Busca", "Ejemplos"],
          rows: [
            ["CH, LL, RR", "CHAQUETA, LLUVIA, PERRO"],
            ["QU (la Q casi siempre va con U)", "QUESO, PARQUE, ESQUÍ"],
            ["GU delante de E o I", "GUERRA, GUITARRA"],
            ["Grupos al empezar: BR, CR, PL, TR, PR", "BRAZO, CREMA, PLAYA, TREN, PRIMO"],
            ["Ñ (casi siempre entre vocales)", "AÑO, NIÑO, MONTAÑA"],
          ],
          caption: "Equipos de letras habituales en español.",
        },
      ],
    },
    {
      heading: "3. Adivina la primera letra",
      blocks: [
        {
          type: "p",
          text: "Las palabras se ven mucho mejor cuando la primera letra está fija. Prueba cada consonante delante, por turnos, y di en voz alta el principio de la palabra: «B… BR… BRA…». Letras como Ñ, RR o X casi nunca empiezan una palabra.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "ZOARB", slots: "B____", highlight: [4] },
          alt: "Las letras desordenadas Z O A R B, con la B iluminada en amarillo. Debajo, la fila de la respuesta empieza con B y tiene cuatro huecos.",
          caption: "Prueba primero la B: BR es un comienzo muy común. BR + A + Z + O = BRAZO.",
        },
      ],
    },
    {
      heading: "4. Separa vocales y consonantes",
      blocks: [
        {
          type: "p",
          text: "Escribe las vocales (A, E, I, O, U) en una línea y las consonantes en otra. En español las palabras alternan mucho entre unas y otras, así que un patrón consonante-vocal-consonante-vocal es un buen primer intento. Y casi todas las palabras terminan en vocal o en N, S, L, R, D o Z.",
        },
      ],
    },
    {
      heading: "5. Usa la pista o el tema",
      blocks: [
        {
          type: "p",
          text: "El tema es la mejor ayuda que vas a tener. Si el tema es **Frutas**, piensa en unas cuantas frutas y compáralas con las letras: MANZANA, NARANJA, CEREZA… La mayoría de los pasatiempos, incluido [Palabras desordenadas en GameLake](/es/juegos/palabras-desordenadas/), te dan un tema justo por eso.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Frutas", tiles: "ZAREEC", slots: "CEREZA", solved: true },
          alt: "El tema Frutas encima de las letras desordenadas Z A R E E C. Debajo, la solución CEREZA en fichas verdes.",
          caption: "Con el tema Frutas, ZAREEC sale rápido: CEREZA. Y si las letras forman otra palabra de la lista, el juego también la acepta.",
        },
      ],
    },
    {
      heading: "6. Vuelve a escribir las letras en otro orden",
      blocks: [
        {
          type: "p",
          text: "El cerebro se atasca en el orden que vio primero. Escribe las letras otra vez, **en círculo**, por orden alfabético o al revés. En el juego online, pulsa **Mezclar**. Una disposición nueva suele hacer que la palabra salte a la vista.",
        },
      ],
    },
    {
      heading: "7. Cuenta las letras",
      blocks: [
        {
          type: "p",
          text: "Si has encontrado una palabra pero sobra una letra, no es la respuesta. Cuenta cuántas veces sale cada letra, sobre todo las dobles: CARRO lleva dos R, y LLAVE dos L.",
        },
      ],
    },
    {
      heading: "8. Busca palabras más cortas dentro",
      blocks: [
        {
          type: "p",
          text: "Las palabras largas suelen estar hechas de otras cortas. Busca palabritas escondidas en las letras, como PARA y SOL en PARASOL o SACA y PUNTAS en SACAPUNTAS. Las palabras compuestas son habituales en los pasatiempos por temas.",
        },
      ],
    },
    {
      heading: "9. Practica un poco cada día",
      blocks: [
        {
          type: "p",
          text: "Ordenar letras se hace más rápido con práctica, porque empiezas a reconocer patrones sin pensar. Un reto diario es el hábito más fácil: el [reto diario de Palabras desordenadas](/es/juegos/palabras-desordenadas/) de GameLake trae un tema nuevo cada día para todos. Para practicar por temporadas, prueba nuestras palabras desordenadas de [Navidad](/es/guias/palabras-desordenadas-navidad/), [Acción de Gracias](/es/guias/palabras-desordenadas-accion-de-gracias/) y [Halloween](/es/guias/palabras-desordenadas-halloween/), con soluciones.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la forma más rápida de ordenar una palabra?",
      "Aparta terminaciones como -CIÓN o -MENTE, busca parejas como CH, LL o QU y prueba una primera letra probable. Un tema o una pista lo acotan enseguida.",
    ],
    [
      "¿Unas mismas letras pueden formar más de una palabra?",
      "A menudo sí: AMOR y ROMA, o SACO y COSA. En Palabras desordenadas de GameLake vale cualquier palabra de la lista que use exactamente las mismas letras.",
    ],
    [
      "¿Ordenar palabras ayuda a la mente?",
      "Es buena práctica para la ortografía, el vocabulario y la detección de patrones, y mucha gente usa los pasatiempos de palabras como un pequeño ejercicio mental diario.",
    ],
    [
      "¿Con qué letras suelen empezar las palabras en español?",
      "La C, la A, la P, la E y la S empiezan muchísimas palabras. La Ñ y la X casi nunca, y la Q casi siempre va seguida de U.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
