import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-tips",
  slug: "trucos-escalera-de-palabras",
  game: "wordladder",
  title: "Cómo resolver una escalera de palabras: 8 trucos que funcionan",
  seoTitle: "Escalera de palabras: 8 trucos para resolverla | GameLake",
  description:
    "Cómo resolver escaleras de palabras más rápido: cuenta las letras distintas, trabaja hacia atrás desde la meta, cambia pronto la vocal y detecta desvíos.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para resolver una escalera de palabras, **compara la palabra inicial y la meta letra por letra**: las letras distintas son las que tienes que cambiar, así que la escalera necesita al menos ese número de pasos. Cámbialas de una en una, **planea pronto el cambio de vocal**, no toques las letras que ya coinciden y **trabaja hacia atrás desde la meta** cuando te atasques. Si ningún paso directo funciona, un **desvío de un paso** con otra letra suele abrir el camino.",
  sections: [
    {
      heading: "1. Cuenta las letras distintas",
      blocks: [
        {
          type: "p",
          text: "Pon las dos palabras una encima de la otra y compáralas posición por posición. Cada letra que no coincide tiene que cambiar al menos una vez, así que **el número de letras distintas es el mínimo de pasos posible**. Si el par del reto es ese mismo número, cada una de esas letras cambia exactamente una vez y las que ya coinciden no se mueven.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "ladder", tiles: "COPA", slots: "TAZA", highlight: [0, 1, 2] },
          alt: "La palabra inicial COPA en fichas color crema con la C, la O y la P iluminadas en dorado, y debajo la palabra meta TAZA en fichas verdes. Solo la A final es igual en las dos.",
          caption: "COPA y TAZA se diferencian en tres letras (en dorado), así que la escalera necesita al menos tres pasos. La A final no se mueve.",
        },
        {
          type: "p",
          text: "Aquí el par es 3, así que la solución cambia la C, la O y la P una vez cada una: COPA, CAPA, CAZA, TAZA. Cuando el par es mayor que esa cuenta, sabes de antemano que una letra tendrá que cambiar dos veces (mira el truco 6).",
        },
      ],
    },
    {
      heading: "2. Trabaja hacia atrás desde la meta",
      blocks: [
        {
          type: "p",
          text: "Una escalera se lee igual en los dos sentidos, así que puedes resolverla de arriba abajo. Haz una lista de las palabras **a un paso de la meta** y busca la que esté más cerca de tu palabra inicial. Junto a TAZA están, entre otras, CAZA, MAZA, RAZA, TAPA, TASA y TIZA. Solo CAZA y TAPA conservan en su sitio una letra de COPA (la C o la P), y desde CAZA hay un paso hasta CAPA y otro más hasta COPA.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["COPA", "CAPA", "CAZA", "TAZA"],
            focus: ["1,1", "2,2", "3,0"],
            found: [["0,0", "0,3"], ["3,0", "3,3"]],
          },
          alt: "La escalera COPA, CAPA, CAZA, TAZA leída de arriba abajo, con la letra cambiada rodeada en cada fila: la segunda, luego la tercera y luego la primera.",
          caption: "Resuelta desde los dos extremos: CAZA está junto a TAZA y conserva la C de COPA.",
        },
        {
          type: "tip",
          text: "En las escaleras largas, trabaja desde los dos extremos a la vez y apunta a una palabra en medio. Dos búsquedas cortas son mucho más fáciles que una larga.",
        },
      ],
    },
    {
      heading: "3. Cambia pronto la vocal",
      blocks: [
        {
          type: "p",
          text: "Las consonantes se cambian con facilidad; las vocales no. De PATO salen varias palabras cambiando la primera letra (DATO, GATO, RATO…), pero ninguna palabra común cambiando la A. PALO tiene cinco vecinas cambiando la primera letra y solo dos cambiando la vocal, PELO y POLO. Así que busca primero el paso que cambia una vocal, mientras aún tienes margen para elegir las consonantes de alrededor.",
        },
        {
          type: "p",
          text: "Si una vocal no puede pasar directamente a la letra que necesitas, deja que pase antes por otra. De LUNA a SOLA, la U se convierte primero en A (LANA, SANA, SALA) y solo después en la O de SOLA.",
        },
      ],
    },
    {
      heading: "4. Respeta las letras que ya coinciden",
      blocks: [
        {
          type: "p",
          text: "Una letra que ya está en su sitio es un avance que tienes guardado. En el juego, las letras que coinciden con la meta llevan una pequeña marca bajo la ficha, así ves de un vistazo lo que te queda por cambiar. Toca una letra que ya coincide solo cuando todos los demás movimientos estén bloqueados, y entonces planea devolverla a su sitio (eso es un desvío, truco 6).",
        },
      ],
    },
    {
      heading: "5. Usa patrones de palabras comunes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Las familias de palabras** dan muchos cambios de primera letra: CASA, MASA, PASA, TASA, o DATO, GATO, PATO, RATO.",
            "**Las terminaciones** cambian a menudo entre A y O: CASA y CASO, PALO y PALA. Pruébalas cuando tengas que cambiar la última letra.",
            "**Los plurales y las formas verbales** valen en el juego (CASAS, PASA, DIJO), y pueden ser el puente que necesitas cerca del final.",
            "**Los diptongos** como UE e IE abren caminos que una vocal sola no abre: NUEVE, NIEVE y HUEVO son buenos escalones.",
          ],
        },
      ],
    },
    {
      heading: "6. Reconoce cuándo hace falta un desvío",
      blocks: [
        {
          type: "p",
          text: "A veces el camino directo está cortado y **una letra tiene que cambiar dos veces**. Eso cuesta un paso más, y por eso el par a veces es mayor que el número de letras distintas. LUNA y SOLA se diferencian en tres letras y, sin embargo, el par es 4:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["LUNA", "LANA", "SANA", "SALA", "SOLA"],
            focus: ["1,1", "2,0", "3,2", "4,1"],
            found: [["0,0", "0,3"], ["4,0", "4,3"]],
          },
          alt: "La escalera LUNA, LANA, SANA, SALA, SOLA leída de arriba abajo, con la letra cambiada rodeada en cada fila. La segunda letra aparece rodeada dos veces: la U pasa a A y luego la A pasa a O.",
          caption: "La segunda letra da un rodeo: la U se convierte en A (para llegar a SANA y SALA) y solo después en O.",
        },
        {
          type: "p",
          text: "Como el par es uno más que las tres letras distintas, cualquier camino más corto tiene que cambiar alguna letra dos veces. Aquí la segunda letra toma prestada una A durante tres peldaños. Cuando veas que el par supera en uno a las letras distintas, busca este tipo de letra temporal. No te preocupes si las marcas de las letras parecen retroceder un paso: Hops juzga cada paso por el número real de pasos que faltan, así que un buen desvío también recibe un **más cerca** de su parte.",
        },
      ],
    },
    {
      heading: "7. Usa bien Enséñame, Deshacer y Mostrar un paso",
      blocks: [
        {
          type: "ul",
          items: [
            "**Deshacer** es gratis. Prueba un paso, mira cómo reacciona Hops (más cerca, de lado o más lejos) y quítalo si no lleva a ninguna parte.",
            "**Enséñame** también es gratis. Hops dice la siguiente palabra de un camino más corto y lo explica, como \"Cambia la O de COPA por A: CAPA. Luego 2 más hasta TAZA.\" La letra y su tecla se iluminan, y el paso lo das tú.",
            "**Mostrar un paso** juega el movimiento por ti, pero cuesta una estrella y parte de tu puntuación. Guárdalo para cuando Enséñame no baste.",
          ],
        },
        {
          type: "p",
          text: "La mejor manera de mejorar es usar Enséñame y luego preguntarte por qué Hops eligió esa letra. Tras unas cuantas escaleras verás los mismos patrones sin ayuda. En las carreras no hay Enséñame ni Mostrar un paso, así que practica antes.",
        },
      ],
    },
    {
      heading: "8. Practica un poco cada día",
      blocks: [
        {
          type: "p",
          text: "Las escaleras se vuelven más fáciles a medida que aprendes qué palabras tienen muchas vecinas. Empieza en Fácil (palabras de 3 letras, par de 3 o 4), sube a Medio y Difícil, y juega la escalera **Diario** de 4 letras en [Escalera de palabras](/es/juegos/escalera-de-palabras/), una nueva cada día. Para practicar con papel y lápiz, prueba nuestros [ejemplos de escalera de palabras con soluciones](/es/guias/ejemplos-escalera-de-palabras/), y si eres nuevo en el juego, lee primero [cómo jugar a la escalera de palabras](/es/guias/como-jugar-escalera-de-palabras/).",
        },
        {
          type: "p",
          text: "Pensar letra por letra también ayuda en otros juegos de palabras: mira nuestras [mejores palabras para empezar](/es/guias/mejores-palabras-para-empezar/) en Adivina la palabra y los trucos para [resolver palabras desordenadas](/es/guias/como-resolver-palabras-desordenadas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Hay algún truco para resolver escaleras de palabras?",
      "Cuenta las letras distintas entre la palabra inicial y la meta para saber el mínimo de pasos, cambia pronto la vocal y trabaja hacia atrás desde la meta cuando te atasques.",
    ],
    [
      "¿Cómo sé el mínimo de pasos que necesita una escalera?",
      "Necesita al menos tantos pasos como letras distintas haya. Si necesita más, una letra tiene que cambiar dos veces. En GameLake, el par te dice el número exacto.",
    ],
    [
      "¿Puede la misma letra cambiar dos veces?",
      "Sí. A veces una letra tiene que tomar un valor temporal para rodear un callejón sin salida, y eso añade un paso. HEAD a TAIL, en inglés, y LUNA a SOLA funcionan así.",
    ],
    [
      "¿Qué hago si me atasco en una escalera de palabras?",
      "Haz una lista de las palabras a un paso de tu palabra actual y a un paso de la meta, y busca un enlace entre ellas. En el juego, Enséñame te muestra el siguiente paso gratis.",
    ],
    [
      "¿Enséñame cuesta estrellas en Escalera de palabras?",
      "No. Enséñame solo explica el siguiente movimiento y lo haces tú. Mostrar un paso lo juega por ti y cuesta una estrella.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-examples", "best-starting-words", "how-to-unscramble-words"],
};

export default article;
