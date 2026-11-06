import type { TranslatedArticle } from "../types";

/** CARA across, CASA and AMOR down, SALO_ waiting for its N. */
const grid = ["CARA#", "A##M#", "SALO.", "A##R#"];

const article: TranslatedArticle = {
  source: "crossword-tips",
  slug: "consejos-crucigramas",
  game: "crossword",
  title: "Consejos para crucigramas: resuelve más rápido y desatáscate",
  seoTitle: "Consejos para resolver crucigramas | GameLake",
  description: "Consejos prácticos para crucigramas: por dónde empezar, cómo desatascarse, plurales y tiempos verbales, pistas de completar y el hábito del minicrucigrama.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Los mejores consejos para crucigramas son **empezar por las pistas de completar la frase**, **escribir las terminaciones** de las que estés seguro (una S si la pista está en plural, una -Ó si está en pasado), **avanzar desde cada respuesta** por las palabras que la cruzan y **pasar rápido a otra pista cuando te atasques** en vez de quedarte mirando una sola. Un **minicrucigrama diario** es la forma más rápida de mejorar: unos minutos al día te dan el vocabulario de los crucigramas.",
  sections: [
    {
      heading: "Por dónde empezar",
      blocks: [
        {
          type: "ol",
          items: [
            "**Primero, las pistas de completar.** «A mal tiempo, buena ___» (CARA) suele ser la pista más fácil de la cuadrícula.",
            "**Después, las respuestas cortas.** Las palabras de tres y cuatro letras tienen pocas opciones y te dan letras para las largas.",
            "**Lee todas las pistas una vez** antes de atascarte en ninguna. Puede que algo de la esquina de abajo sea evidente.",
            "**Crece desde lo que tienes.** Cada respuesta nueva da letras a las palabras que la cruzan.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: grid, blocks: true, active: ["2,0", "2,1", "2,2", "2,3", "2,4"], cursor: "2,4" },
          alt: "Un crucigrama pequeño. CARA está escrita en horizontal arriba, CASA y AMOR bajan en vertical, y la tercera fila horizontal dice SALO con una casilla vacía al final, resaltada y con el cursor encima.",
          caption: "Empieza por CARA, y CASA y AMOR salen enseguida. Ahora a SALO_ solo le falta una letra.",
        },
      ],
    },
    {
      heading: "Las señales de la pista",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pista en plural, respuesta en plural:** «Árboles» acaba en S (PINOS, OLMOS).",
            "**El tiempo verbal coincide:** si la pista está en pasado («Escribió»), la respuesta también (ANOTÓ, no ANOTA).",
            "**Género:** «Blanca» pide una respuesta en femenino (NÍVEA, no NÍVEO).",
            "**Abreviaturas:** «abrev.» o una forma corta en la pista («Señor, abrev.») indica una respuesta abreviada (SR).",
            "**Otros idiomas:** «en francés» o «en inglés» significa que la respuesta también lo está («Amigo, en francés» = AMI).",
          ],
        },
      ],
    },
    {
      heading: "Cómo desatascarte",
      blocks: [
        {
          type: "ol",
          items: [
            "**Déjala y vuelve luego.** Tu cabeza sigue trabajando; casi todas las pistas atascadas caen a la segunda mirada.",
            "**Prueba otro significado.** «Planta» puede ser un vegetal, un piso de un edificio o la de los pies.",
            "**Lee la pista en voz alta.** Ayuda a oír los juegos de palabras y los dobles sentidos.",
            "**Pon una letra de la que estés seguro** (a menudo la última) y mira si alguna palabra que la cruza encaja.",
            "**Usa Comprobar antes que Revelar.** Encontrar una letra mal es mejor que que te den la respuesta entera.",
          ],
        },
      ],
    },
    {
      heading: "Consejos para minicrucigramas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Todas las casillas se cruzan**: cada letra pertenece a una horizontal y a una vertical, así que una respuesta siempre ayuda a otra.",
            "**La velocidad viene de no pararse.** Salta a la siguiente pista en cuanto dudes.",
            "**Escribe la fila entera** cuando estés bastante seguro: las palabras que la cruzan lo confirmarán.",
            "**Mira la forma.** En un mini de 5 × 5, las respuestas que acaban en el borde derecho o en el de abajo suelen terminar en vocal (A, O, E) o en S.",
          ],
        },
      ],
    },
    {
      heading: "Cómo mejorar en los crucigramas",
      blocks: [
        { type: "p", text: "Haz un crucigrama pequeño cada día. Los crucigramas repiten una y otra vez las mismas palabras útiles (ARA, ASA, ALA, OCA, ERA), y el hábito diario te las enseña rápido. Lee las respuestas de las pistas que fallaste: la semana que viene te saldrán solas. Nuestra [guía paso a paso del crucigrama](/es/guias/como-hacer-un-crucigrama/) reúne las palabras cortas que todo aficionado acaba aprendiendo." },
        { type: "tip", text: "El [crucigrama diario de GameLake](/es/juegos/crucigrama/) trae un crucigrama nuevo cada día, el mismo para todos. Comprobar marca las letras erróneas, Revelar te da una letra (tres por crucigrama), y cuantas menos revelaciones y menos tiempo, más estrellas." },
      ],
    },
  ],
  faq: [
    ["¿Cómo se mejora en los crucigramas?", "Haz un crucigrama pequeño cada día, empieza por las pistas de completar, aprende las palabras cortas que se repiten (como ARA, ASA y OCA) y lee las respuestas de las pistas que fallaste."],
    ["¿Qué hay que hacer primero en un crucigrama?", "Leer las pistas y rellenar las de completar la frase y las respuestas cortas. Después, avanzar desde esas letras por las palabras que las cruzan."],
    ["¿Qué significa un signo de interrogación en una pista?", "Juego de palabras: la pista no va en sentido literal. Piensa en dobles sentidos y frases hechas. «¿Tiene dientes pero no muerde?» puede ser PEINE."],
    ["¿Es trampa buscar las respuestas de un crucigrama?", "El crucigrama es tuyo. Buscar te enseña palabras nuevas, pero prueba antes Comprobar, que solo marca las letras erróneas, para conservar más la gracia."],
    ["¿Cuánto se tarda en un minicrucigrama?", "Los principiantes suelen tardar de 3 a 5 minutos; quien los hace a menudo termina un mini de 5 × 5 en un minuto más o menos."],
  ],
  related: ["how-to-do-a-crossword-puzzle", "hard-hangman-words", "word-ladder-tips"],
};

export default article;
