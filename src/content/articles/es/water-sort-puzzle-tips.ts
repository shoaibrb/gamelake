import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "water-sort-puzzle-tips",
  slug: "trucos-ordenar-colores-water-sort",
  game: "watersort",
  title: "Trucos para ordenar colores (Water Sort): cómo resolver cualquier nivel",
  seoTitle: "Trucos de Water Sort: resuelve cualquier nivel | GameLake",
  description:
    "Cómo resolver niveles de ordenar colores: cuida el frasco vacío, mira qué destapa cada vertido, termina frascos pronto y usa Deshacer, + Frasco y Enséñame.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para resolver un puzle de ordenar colores (water sort), mantén un **frasco vacío** libre todo el tiempo que puedas y, antes de cada vertido, mira **qué color deja al descubierto** y adónde puede ir ese color después. Termina un frasco siempre que un vertido lo llene, no repartas un color entre varios frascos y deshaz pronto, no tarde. En GameLake un programa comprueba antes cada nivel, así que siempre hay una forma de resolverlo.",
  sections: [
    {
      heading: "Las reglas en 30 segundos",
      blocks: [
        {
          type: "ul",
          items: [
            "Toca un frasco para levantarlo y luego toca otro para verter en él.",
            "El agua solo cae sobre el **mismo color** o en un **frasco vacío**.",
            "Cada frasco tiene **4 capas**. Todas las capas del color de arriba se vierten juntas, tantas como quepan; el resto se queda.",
            "Un frasco lleno de un solo color recibe un tapón de nenúfar y queda terminado. Pon cada color en su propio frasco para ganar.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[0, 2, 1, 1], [3, 1], []],
            pour: [0, 1],
          },
          alt: "Tres frascos. El primero tiene rojo, azul y dos capas amarillas arriba. El segundo tiene verde con un amarillo encima. El tercero está vacío. Una flecha muestra un vertido del primer frasco al segundo.",
          caption:
            "Las dos capas amarillas se vierten juntas sobre el amarillo y llenan el segundo frasco. Verter amarillo sobre verde no estaría permitido.",
        },
        {
          type: "p",
          text: "Si en el frasco de destino solo cabe una parte del color de arriba, solo se mueve esa parte. Tres amarillos vertidos en un frasco con un hueco libre mueven un amarillo y dejan dos atrás, que casi nunca es lo que quieres.",
        },
      ],
    },
    {
      heading: "Truco 1: cuida tu frasco vacío",
      blocks: [
        {
          type: "p",
          text: "Todos los niveles de GameLake empiezan con **dos frascos vacíos**, y son lo más valioso del tablero. Un frasco vacío es el único sitio donde puedes poner un color que no tiene adónde ir, así que es tu forma de sacar capas enterradas.",
        },
        {
          type: "p",
          text: "Intenta no llenar un frasco vacío con un color que se va a quedar ahí parado. Un buen uso de un frasco vacío es un vertido que te permite vaciarlo de nuevo pronto, o uno que empieza un frasco que puedes terminar: el mismo color saliendo de otros dos o tres frascos en los siguientes vertidos.",
        },
      ],
    },
    {
      heading: "Truco 2: mira qué destapa cada vertido",
      blocks: [
        {
          type: "p",
          text: "Cada vertido deja a la vista la capa de debajo. Antes de verter, pregúntate: cuando este color se mueva, ¿adónde va el color de debajo? Si la respuesta es \"a ningún sitio\", puede que el vertido solo cambie el problema de lugar. Si el color de debajo puede ir directamente sobre un color igual, el vertido suele ser bueno.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0, 4], [3, 0], []],
                pour: [0, 2],
              },
              alt: "El primer frasco tiene azul, rojo, rojo y morado arriba. El segundo tiene verde y rojo. El tercero está vacío. Una flecha muestra el morado vertiéndose en el frasco vacío.",
              caption: "Deja el morado en el frasco vacío...",
            },
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0], [3, 0], [4]],
                pour: [0, 1],
              },
              alt: "Ahora el primer frasco tiene dos capas rojas arriba, y una flecha muestra cómo se vierten sobre el rojo del segundo frasco.",
              caption:
                "...y los dos rojos que tapaba pueden unirse al otro rojo.",
            },
          ],
        },
        {
          type: "p",
          text: "Así es exactamente como **Enséñame** explica un vertido como ese: \"Usa el frasco vacío para liberar el rojo de debajo: vierte ahí el morado.\"",
        },
      ],
    },
    {
      heading: "Truco 3: termina frascos cuando puedas",
      blocks: [
        {
          type: "p",
          text: "Un vertido que completa un frasco casi siempre vale la pena. Un frasco terminado deja de estorbar para siempre, ya no se puede bloquear y es un color menos en el que pensar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [
              [1, 1, 1],
              [2, 0, 1],
              [0, 0, 2],
            ],
            pour: [1, 0],
            good: [0],
          },
          alt: "El primer frasco tiene tres capas amarillas. El segundo tiene azul, rojo y un amarillo arriba. Una flecha muestra el amarillo vertiéndose en el primer frasco, que queda lleno de amarillo.",
          caption:
            "Un solo vertido completa el frasco amarillo, que recibe su tapón de nenúfar.",
        },
      ],
    },
    {
      heading: "Truco 4: mantén cada color junto",
      blocks: [
        {
          type: "p",
          text: "Repartir un color entre dos frascos a medio llenar te cuesta vertidos extra más adelante, porque tendrás que volver a juntarlo, y ocupa un espacio que necesitas para otros colores. Cuando dos frascos tengan el mismo color arriba, vierte el **montón más pequeño sobre el más grande** para que el grande se convierta en la casa de ese color.",
        },
        {
          type: "p",
          text: "Un color que está justo en el **fondo** de un frasco es un candidato natural a ser el color final de ese frasco: cuando todo lo de encima se haya ido, las demás capas de ese color se pueden verter directamente.",
        },
      ],
    },
    {
      heading: "Truco 5: piensa dos o tres vertidos por delante",
      blocks: [
        {
          type: "ol",
          items: [
            "Busca vertidos que completen un frasco. Hazlos primero.",
            "Busca vertidos sobre un color igual que además destapen un color con adónde ir.",
            "Solo entonces usa un frasco vacío, y elige el vertido que libere la capa de debajo más útil.",
            "Si todas las opciones te dejan sin frasco vacío y sin colores iguales arriba, para y deshaz antes de quedarte encerrado.",
          ],
        },
        {
          type: "tip",
          text: "Con menos vertidos ganas más estrellas. Iguala la mejor jugada de Hops (el **par** del nivel) para conseguir tres estrellas; si te quedas en más o menos una cuarta parte por encima del par, más uno, todavía consigues dos.",
        },
      ],
    },
    {
      heading: "Si te atascas: Deshacer, + Frasco, Reiniciar o Enséñame",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Colores", "Deshacer por nivel", "+ Frasco"],
          rows: [
            ["Fácil", "4–5", "5", "Sí, una vez por nivel"],
            ["Medio", "7–8", "3", "Sí, una vez por nivel"],
            ["Difícil", "10–12", "1", "No"],
            ["Diario", "9", "2", "No"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Deshacer** anula tu último vertido. Solo tienes unos pocos por nivel, así que úsalos para volver atrás tras un error, no para explorar.",
            "**+ Frasco** añade un frasco vacío extra en Fácil y Medio. Ayuda muchísimo en un tablero abarrotado, así que guárdalo hasta que de verdad lo necesites.",
            "**Reiniciar** devuelve el nivel al principio y te devuelve tus deshacer.",
            "**Enséñame** calcula una jugada ganadora desde donde estás y te explica el siguiente vertido con palabras sencillas. Si ya no queda ninguna jugada ganadora, te lo dice, para que sepas que toca deshacer o reiniciar.",
          ],
        },
      ],
    },
    {
      heading: "¿Todos los niveles de ordenar colores tienen solución?",
      blocks: [
        {
          type: "p",
          text: "En GameLake, sí. Cada nivel se reparte al azar y luego un programa busca una forma de ordenarlo antes de que lo veas. Los niveles que el programa no puede ordenar, y los que son demasiado fáciles, se descartan. El número de vertidos de la mejor solución del programa se convierte en el par del nivel. Eso significa que si te atascas, el nivel no está roto: un vertido anterior te sacó del camino ganador, y Deshacer, Reiniciar o Enséñame te devolverán a él.",
        },
        {
          type: "p",
          text: "Las personas daltónicas pueden ordenar por forma: cada color lleva su propio símbolo en cada capa, como un corazón, una estrella, una gota, una hoja o una luna.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Todos los niveles de ordenar colores tienen solución?",
      "En GameLake, sí. Un programa comprueba cada nivel antes de que lo juegues, así que desde el principio siempre hay una jugada ganadora.",
    ],
    [
      "¿Cuántas capas caben en cada frasco?",
      "Cuatro. Un frasco con cuatro capas de un solo color está terminado y recibe un tapón de nenúfar.",
    ],
    [
      "¿Se puede verter sobre un color distinto?",
      "No. El agua solo cae sobre el mismo color o en un frasco vacío.",
    ],
    [
      "¿Qué hago si me atasco en ordenar colores?",
      "Deshaz algunos vertidos, añade el frasco extra en Fácil o Medio, o reinicia. Enséñame te muestra un vertido que todavía lleva a la victoria, o te avisa de que ya no queda ninguna jugada ganadora.",
    ],
    [
      "¿Cómo se consiguen tres estrellas?",
      "Resuelve el nivel con tantos vertidos como la mejor jugada de Hops (el par) o menos. Unos pocos vertidos por encima del par todavía te dan dos estrellas.",
    ],
  ],
  related: [
    "how-to-play-water-sort-puzzle",
    "block-puzzle-tips",
    "how-to-solve-nonograms",
  ],
};

export default article;
