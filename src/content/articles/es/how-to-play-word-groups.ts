import type { TranslatedArticle } from "../types";

const BOARD = [
  "ESPADA", "CARACOL", "KIWI", "ZAPATO",
  "COCO", "PAYASO", "GLOBO", "MANGO",
  "HUEVO", "CEREZA", "LUNA", "PIRATA",
  "LIMÓN", "TORTUGA", "GRANADA", "MARTILLO",
];

const article: TranslatedArticle = {
  source: "how-to-play-word-groups",
  slug: "como-jugar-agrupar-palabras",
  game: "groups",
  title: "Cómo jugar a Agrupar palabras: reglas del juego de conexiones",
  seoTitle: "Cómo jugar a Agrupar palabras: reglas | GameLake",
  description:
    "Cómo jugar a un juego de conexiones de palabras: 16 palabras, cuatro grupos ocultos y cuatro fallos. Reglas, colores y un ejemplo resuelto.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "En un juego de agrupar palabras tienes **16 palabras que esconden cuatro grupos de cuatro**. Elige cuatro palabras que creas que tienen algo en común y envíalas: si aciertas, se juntan en un grupo de color; si fallas, pierdes uno de tus **cuatro fallos**. Encuentra los cuatro grupos antes de quedarte sin fallos para ganar. Algunas palabras parecen encajar en más de un grupo, y el truco está en descubrir a cuál pertenecen de verdad.",
  sections: [
    {
      heading: "El tablero",
      blocks: [
        {
          type: "p",
          text: "Cada partida empieza con dieciséis palabras en una cuadrícula de 4 × 4, en orden aleatorio. Entre ellas se esconden exactamente **cuatro grupos de cuatro**. Un grupo puede ser una categoría sencilla (frutas), una descripción (tienen una cáscara dura), una palabra que completa un hueco (PEZ ___) o un juego de palabras (palabras que esconden un animal). El juego se hizo popular con Connections del New York Times; [Agrupar palabras](/es/juegos/agrupar-palabras/) en GameLake es nuestra propia versión, con tableros escritos en seis idiomas.",
        },
        {
          type: "diagram",
          diagram: { kind: "groups", words: BOARD, mistakes: 0 },
          alt: "Un tablero de 4 por 4 fichas de palabras: ESPADA, CARACOL, KIWI, ZAPATO, COCO, PAYASO, GLOBO, MANGO, HUEVO, CEREZA, LUNA, PIRATA, LIMÓN, TORTUGA, GRANADA, MARTILLO. Debajo, cuatro nenúfares verdes: quedan cuatro fallos.",
          caption: "Dieciséis palabras, cuatro grupos. Los nenúfares de abajo son tus cuatro fallos.",
        },
      ],
    },
    {
      heading: "Cómo se juega",
      blocks: [
        {
          type: "ol",
          items: [
            "Repasa las dieciséis palabras y busca cuatro que parezcan tener algo en común.",
            "**Toca las cuatro palabras** y luego **Comprobar**.",
            "Si las cuatro van juntas, se convierten en una **barra de color** con el nombre del grupo y salen del tablero.",
            "Si no, pierdes uno de tus **cuatro fallos**. Cuando tres de tus cuatro palabras eran correctas, te avisa: **¡Te falta una!**",
            "Sigue hasta encontrar los cuatro grupos (ganas) o gastar tus fallos (la ronda termina y se muestran las respuestas).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["CARACOL", "KIWI", "ZAPATO", "COCO", "GLOBO", "MANGO", "HUEVO", "CEREZA", "PIRATA", "LIMÓN", "TORTUGA", "GRANADA"],
            solved: [{ name: "PEZ ___", level: 3, words: ["ESPADA", "PAYASO", "LUNA", "MARTILLO"] }],
            picked: ["KIWI", "MANGO", "CEREZA", "LIMÓN"],
            mistakes: 0,
          },
          alt: "El tablero después de encontrar un grupo: una barra naranja PEZ ___ con ESPADA, PAYASO, LUNA, MARTILLO. Debajo quedan doce palabras, con KIWI, MANGO, CEREZA y LIMÓN seleccionadas en lima.",
          caption: "PEZ ESPADA, PEZ PAYASO, PEZ LUNA, PEZ MARTILLO: encontrado. Ahora hay cuatro frutas seleccionadas, pero COCO y GRANADA también son frutas…",
        },
      ],
    },
    {
      heading: "Los cuatro colores",
      blocks: [
        {
          type: "p",
          text: "Los grupos tienen cuatro niveles de dificultad, cada uno con su color. En GameLake son:",
        },
        {
          type: "table",
          head: ["Color", "Nivel", "Ejemplo"],
          rows: [
            ["Lima", "Categoría sencilla", "Frutas: KIWI, MANGO, CEREZA, LIMÓN"],
            ["Turquesa", "Tienen o hacen algo", "Tienen cáscara dura o caparazón: HUEVO, CARACOL, TORTUGA, COCO"],
            ["Naranja", "Completa el hueco", "PEZ ___: ESPADA, PAYASO, LUNA, MARTILLO"],
            ["Violeta", "Juego de palabras", "Esconden un animal: ZAPATO, GLOBO, PIRATA, GRANADA"],
          ],
          caption: "Las respuestas del tablero de ejemplo.",
        },
        {
          type: "p",
          text: "Los tableros fáciles usan los dos primeros niveles, los medios tienen un grupo de cada y los difíciles se apoyan en los grupos naranja y violeta.",
        },
      ],
    },
    {
      heading: "Las trampas: palabras que encajan dos veces",
      blocks: [
        {
          type: "p",
          text: "El juego es difícil porque algunas palabras **encajan en más de un grupo**. En el ejemplo hay seis frutas (KIWI, MANGO, CEREZA, LIMÓN, COCO y GRANADA), pero solo cuatro pueden formar el grupo de frutas. El COCO tiene una cáscara dura, y ese grupo lo necesita: sin él solo hay tres cosas con cáscara dura o caparazón. GRANADA esconde una RANA, y el grupo de animales ocultos también la necesita. Así que las frutas son las otras cuatro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["CARACOL", "ZAPATO", "COCO", "GLOBO", "HUEVO", "PIRATA", "TORTUGA", "GRANADA"],
            solved: [
              { name: "PEZ ___", level: 3, words: ["ESPADA", "PAYASO", "LUNA", "MARTILLO"] },
              { name: "Frutas", level: 1, words: ["KIWI", "MANGO", "CEREZA", "LIMÓN"] },
            ],
            warn: ["COCO", "GRANADA"],
            mistakes: 0,
          },
          alt: "Dos grupos resueltos: PEZ ___ en naranja y Frutas en lima. Quedan ocho palabras: CARACOL, ZAPATO, COCO, GLOBO, HUEVO, PIRATA, TORTUGA, GRANADA, con COCO y GRANADA marcadas en naranja.",
          caption: "COCO y GRANADA eran las trampas. COCO va con HUEVO, CARACOL y TORTUGA; GRANADA con ZAPATO, GLOBO y PIRATA: RANA, PATO, LOBO, RATA.",
        },
        {
          type: "p",
          text: "Cada tablero de GameLake se comprueba para que tenga **una única** forma de repartir las dieciséis palabras en cuatro grupos, así que pensando con cuidado siempre puedes demostrar la respuesta antes de enviarla.",
        },
      ],
    },
    {
      heading: "Ayuda cuando te atascas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mezclar** cambia las palabras de sitio. Una disposición nueva suele mostrarte una conexión que no habías visto.",
            "**Enséñame** hace que Hops te diga el grupo más fácil que queda y te dé una de sus palabras.",
            "El tablero **diario** es el mismo para todos, y puedes compartir tu resultado como cuadrados de colores sin desvelar nada.",
            "**Compite** con un amigo en el mismo tablero enviándole un enlace.",
          ],
        },
        {
          type: "p",
          text: "Para técnicas que resuelven tableros más difíciles, lee nuestra [guía de estrategia de Agrupar palabras](/es/guias/estrategia-agrupar-palabras/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántos fallos puedes cometer en Agrupar palabras?",
      "Cuatro. Cada intento fallido cuesta un nenúfar, y la ronda termina cuando se acaban.",
    ],
    [
      "¿Qué significa «¡Te falta una!»?",
      "Que tres de las cuatro palabras que elegiste son del mismo grupo. Cambia una palabra y vuelve a intentarlo.",
    ],
    [
      "¿Puede una palabra estar en dos grupos?",
      "Puede parecer que encaja en dos, pero en la solución solo pertenece a uno. Esas palabras son las trampas.",
    ],
    [
      "¿Qué significan los colores?",
      "Indican la dificultad: lima es una categoría sencilla, turquesa es «tienen o hacen algo», naranja es completar un hueco y violeta es un juego de palabras.",
    ],
    [
      "¿Hay un tablero diario de Agrupar palabras?",
      "Sí. Cada día sale un tablero nuevo, el mismo para todos, y puedes compartir tu resultado sin desvelar las respuestas.",
    ],
  ],
  related: ["word-groups-strategy", "how-to-unscramble-words", "best-starting-words", "how-to-do-a-crossword-puzzle"],
};

export default article;
