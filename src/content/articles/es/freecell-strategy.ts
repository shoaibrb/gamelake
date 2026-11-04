import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "freecell-strategy",
  slug: "estrategia-freecell",
  game: "freecell",
  title: "Estrategia de FreeCell: cómo ganar (casi) todas las manos",
  seoTitle: "Estrategia de FreeCell: gana casi todas las manos | GameLake",
  description:
    "Casi todas las manos de FreeCell se pueden ganar. Planea antes, libera los Ases, deja celdas vacías, lucha por columnas vacías y mueve escaleras largas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Casi todas las manos de FreeCell se pueden ganar: de los 32 000 repartos de la versión original de Windows, solo el **n.º 11982** es imposible. Para ganar, **planea antes de mover**, desentierra primero los **Ases y las cartas bajas**, usa las **celdas libres con moderación** y trabaja para conseguir una **columna vacía**, que vale más que cualquier celda libre porque duplica cuántas cartas puedes mover a la vez.",
  sections: [
    {
      heading: "¿Se pueden ganar todas las partidas de FreeCell?",
      blocks: [
        {
          type: "p",
          text: "Casi. El FreeCell es famoso por esto: con todas las cartas boca arriba y cuatro celdas libres para trabajar, el conjunto clásico de Windows de 32 000 repartos numerados tiene **solo uno** que no se puede resolver, **el n.º 11982**. Estudios por ordenador de conjuntos mucho mayores han encontrado otros imposibles, pero son rarísimos.",
        },
        {
          type: "p",
          text: "Así que cuando pierdes una partida de FreeCell, casi seguro que es un problema de planificación y no de mala suerte, y eso es justo lo que lo hace tan satisfactorio. En GameLake todos los repartos salen de los 600 primeros números clásicos, y todos se pueden ganar.",
        },
      ],
    },
    {
      heading: "Las estrategias",
      blocks: [
        {
          type: "h3",
          text: "1. Lee todo el reparto antes del primer movimiento",
        },
        {
          type: "p",
          text: "No hay nada oculto, así que el primer minuto es el más valioso. Localiza los cuatro Ases y los 2, cuenta cuántas cartas tiene encima cada uno y busca una columna corta que puedas vaciar. Luego planea los primeros movimientos antes de tocar ninguna carta.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { up: ["J♦", "K♦", "2♠", "4♣", "3♠", "6♦", "6♠"] },
              { up: ["2♦", "K♣", "K♠", "5♣", "10♦", "8♠", "9♣"] },
              { up: ["9♥", "9♠", "9♦", "10♠", "4♠", "8♦", "2♥"] },
              { up: ["J♣", "5♠", "Q♦", "Q♥", "10♥", "Q♠", "6♥"] },
              { up: ["5♦", "A♦", "J♠", "4♥", "8♥", "6♣"] },
              { up: ["7♥", "Q♣", "A♠", "A♣", "2♣", "3♦"] },
              { up: ["7♣", "K♥", "A♥", "4♦", "J♥", "8♣"] },
              { up: ["5♥", "3♥", "3♣", "7♠", "7♦", "10♣"] },
            ],
            warn: ["c4.1", "c5.2", "c5.3", "c6.2"],
            numbers: true,
          },
          alt: "El reparto número 1 de FreeCell con los cuatro Ases rodeados en naranja: el As de diamantes en la columna 5, bajo cuatro cartas; el As de tréboles en la columna 6, bajo dos cartas, con el As de picas justo debajo; y el As de corazones en la columna 7, bajo tres cartas.",
          caption:
            "Los Ases del reparto n.º 1. La columna 6 es el comienzo evidente: dos Ases bajo solo dos cartas.",
        },
        {
          type: "h3",
          text: "2. Libera primero los Ases y las cartas bajas",
        },
        {
          type: "p",
          text: "Las cartas bajas muy enterradas son las que hacen perder partidas: hasta que el A♦ esté en casa, no puede subir ningún diamante. Dirige cada movimiento del principio a destapar un As o un 2. En el reparto n.º 1, poner el 3♦ y el 2♣ de la columna 6 en celdas libres manda tres cartas a casa de golpe (mira [cómo jugar al FreeCell](/es/guias/como-jugar-freecell/) para esa apertura).",
        },
        {
          type: "h3",
          text: "3. Trata las celdas libres como algo caro",
        },
        {
          type: "p",
          text: "Una celda libre es fácil de llenar y difícil de vaciar: la carta que hay en ella espera justo el sitio adecuado. Cada celda ocupada además reduce las escaleras que puedes mover. Usa una celda cuando claramente te acerque a una carta baja, y ten mucho cuidado al llenar la **última**, que te deja moviendo solo cartas sueltas.",
        },
        {
          type: "h3",
          text: "4. Lucha por una columna vacía",
        },
        {
          type: "p",
          text: "Una columna vacía admite cualquier carta o escalera, y **duplica** el tamaño de escalera que puedes mover. Con cuatro celdas libres vacías puedes mover 5 cartas; con una columna vacía más, 10. Así que merece la pena vaciar pronto las columnas cortas (de la 5 a la 8 empiezan con seis cartas) y, cuando una columna esté vacía, no la llenes con una sola carta salvo que esa carta desbloquee algo importante.",
        },
        {
          type: "table",
          head: ["Tienes", "Escalera más larga que puedes mover"],
          rows: [
            ["4 celdas libres, ninguna columna vacía", "5 cartas"],
            ["2 celdas libres, 1 columna vacía", "6 cartas"],
            ["4 celdas libres, 1 columna vacía", "10 cartas"],
            ["0 celdas libres, 2 columnas vacías", "4 cartas"],
          ],
          caption: "(celdas libres vacías + 1) × 2 por cada columna vacía.",
        },
        {
          type: "h3",
          text: "5. Mueve escaleras enteras de una vez",
        },
        {
          type: "p",
          text: "No tienes que pasar una escalera por las celdas libres carta a carta: si tienes sitio, muévela de una vez y deja que el juego haga los pasos. Antes de hacerlo, comprueba el límite, sobre todo cuando las celdas están medio llenas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ card: "Q♣" }, {}, {}, {}],
            topLabels: [{ from: 0, to: 3, text: "Celdas libres: 3 vacías" }],
            columns: [
              { up: ["4♥", "10♥"] },
              { up: ["K♦", "9♠", "8♥", "7♣", "6♦"] },
            ],
            ring: ["c1.1-"],
            arrows: [["c1.1", "c0+"]],
            note: "4 cartas, 3 celdas vacías: (3 + 1) × 1 = 4. Permitido.",
          },
          alt: "Una celda libre tiene la Reina de tréboles y tres están vacías. Una escalera de 9 de picas, 8 de corazones, 7 de tréboles y 6 de diamantes está rodeada y una flecha la lleva sobre el 10 de corazones de la columna de al lado.",
          caption:
            "Con tres celdas vacías (y ninguna columna vacía en otro sitio) puedes mover exactamente cuatro cartas. Con una celda más ocupada, este movimiento sería imposible.",
        },
        {
          type: "h3",
          text: "6. Llena las columnas vacías con escaleras largas, mejor si empiezan por un Rey",
        },
        {
          type: "p",
          text: "Un Rey nunca puede ir sobre otra carta, así que un Rey al fondo de una columna está en su sitio perfecto. Cuando llenes una columna vacía, lo ideal es una escalera larga que empiece por un Rey: ya no tendrá que moverse nunca más.",
        },
        {
          type: "h3",
          text: "7. No entierres cartas bajas",
        },
        {
          type: "p",
          text: "Antes de poner cartas en una columna, mira lo que hay debajo. Construir una escalera larga encima de un 2 significa que más adelante tendrás que volver a mover toda esa escalera. Mejor construye en columnas que solo tengan cartas altas.",
        },
        {
          type: "h3",
          text: "8. No mandes cartas a casa con prisa",
        },
        {
          type: "p",
          text: "Un 6 rojo en su fundación ya no puede sostener un 5 negro. GameLake solo manda cartas a casa automáticamente cuando ya no pueden hacer falta; sube las demás a mano solo cuando claramente ayude. Si te diste demasiada prisa, puedes arrastrar la carta de arriba de una fundación de vuelta a una columna.",
        },
        {
          type: "h3",
          text: "9. Deshaz, y pregúntale a Hops",
        },
        {
          type: "p",
          text: "Como no hay suerte, Deshacer es una herramienta para aprender: cuando un plan se atasca, vuelve al punto donde lo elegiste y prueba la otra rama. GameLake guarda hasta 60 movimientos. Con **Enséñame**, Hops ilumina un buen movimiento y te lo explica, por ejemplo qué carta baja enterrada desentierra, y comprueba con un programa que el reparto todavía se puede ganar.",
        },
      ],
    },
    {
      heading: "Una lista rápida",
      blocks: [
        {
          type: "ol",
          items: [
            "Manda a casa cualquier As o 2 que puedas.",
            "Haz un movimiento que destape un As o una carta baja, a ser posible sin usar una celda libre.",
            "Vacía una columna corta, o déjala a una carta de vaciarse.",
            "Usa las celdas libres solo para una ganancia clara, y deja al menos una vacía siempre que puedas.",
            "Llena una columna vacía con una escalera larga, mejor si empieza por un Rey.",
          ],
        },
        {
          type: "p",
          text: "Empieza en Fácil para practicar la planificación y luego sube a Medio, Difícil y el Diario. Para los primos del FreeCell con cartas ocultas, mira [cómo ganar al solitario](/es/guias/como-ganar-solitario/) y la [estrategia para el Solitario Spider](/es/guias/estrategia-solitario-spider/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Se pueden ganar todas las partidas de FreeCell?",
      "Casi. De los 32 000 repartos clásicos de Windows, solo el n.º 11982 no se puede ganar. También hay repartos imposibles en conjuntos mayores, pero son rarísimos. Todos los repartos de GameLake se pueden ganar.",
    ],
    [
      "¿Cuál es el reparto más difícil de FreeCell?",
      "El n.º 11982 es el famoso, porque es el único imposible de los 32 000 originales. Entre los que se pueden ganar, la dificultad depende de lo enterradas que estén las cartas bajas; en GameLake, el nivel Difícil elige los repartos que a un programa le resultaron más difíciles.",
    ],
    [
      "¿Es mejor una columna vacía que una celda libre?",
      "Sí. Una celda libre guarda una carta; una columna vacía admite cualquier escalera y duplica el número de cartas que puedes mover a la vez.",
    ],
    [
      "¿Qué hay que hacer primero en el FreeCell?",
      "Mirar todo el reparto. Localiza los Ases y los 2, cuenta las cartas que tienen encima y planea movimientos que los liberen sin llenar las celdas libres.",
    ],
    [
      "¿El FreeCell es suerte o habilidad?",
      "Casi todo habilidad. Todas las cartas están a la vista desde el principio y casi todos los repartos se pueden ganar, así que el resultado depende de la planificación.",
    ],
  ],
  related: [
    "how-to-play-freecell",
    "spider-solitaire-strategy",
    "how-to-win-solitaire",
  ],
};

export default article;
