import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "reglas-del-solitario",
  game: "solitaire",
  title: "Reglas del solitario: cómo jugar, para principiantes",
  seoTitle: "Reglas del solitario: cómo se juega, paso a paso | GameLake",
  description:
    "Aprende las reglas del solitario clásico (Klondike) y sigue una partida real jugada a jugada: fundaciones, bajar alternando, el mazo y columnas vacías.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En el solitario intentas llevar las 52 cartas a **cuatro fundaciones**, una por palo, del **As al Rey**. En las siete columnas construyes **bajando y alternando colores** (un 6 rojo sobre un 7 negro), das la vuelta a cada carta boca abajo que destapas y solo puedes ocupar una columna vacía con un **Rey**. Cuando te quedes sin movimientos, saca cartas del mazo.",
  sections: [
    {
      heading: "Qué tienes que conseguir",
      blocks: [
        {
          type: "p",
          text: "El juego de cartas que casi todo el mundo llama Solitario es el **Klondike**. Se juega a solas con una baraja francesa normal de 52 cartas. Ganas cuando todas las cartas están ordenadas en las cuatro fundaciones: todas las picas del As al Rey en una pila, todos los corazones en otra, y así con los demás palos.",
        },
        {
          type: "p",
          text: "Al principio se reparten 28 cartas en siete columnas (la **mesa**), con solo la carta de arriba de cada columna boca arriba, y las otras 24 esperan boca abajo en el **mazo**. Si juegas con cartas de verdad, [cómo jugar al solitario con cartas](/es/guias/como-jugar-solitario-cartas/) explica el reparto paso a paso. Esta guía trata de lo que viene después: las reglas y una primera partida jugada movimiento a movimiento.",
        },
      ],
    },
    {
      heading: "Las reglas del solitario",
      blocks: [
        {
          type: "table",
          head: ["Dónde", "Qué puedes hacer"],
          rows: [
            [
              "Fundaciones",
              "Empieza cada pila con un As y luego añade el 2, el 3, el 4… del **mismo palo**, hasta el Rey.",
            ],
            [
              "Columnas de la mesa",
              "Pon una carta sobre otra boca arriba que valga **un punto más** y sea del **color contrario**: un 9 negro sobre un 10 rojo.",
            ],
            [
              "Escaleras",
              "Mueve juntas las cartas boca arriba de una escalera, siempre que su carta de arriba encaje donde la pones.",
            ],
            [
              "Cartas boca abajo",
              "Cuando la última carta boca arriba sale de una columna, dale la vuelta a la carta de debajo.",
            ],
            [
              "Columnas vacías",
              "Solo puede ir un Rey, o una escalera que empiece por un Rey.",
            ],
            [
              "Mazo y descarte",
              "Saca cartas del mazo al descarte. Solo se puede jugar la carta de arriba del descarte.",
            ],
          ],
          caption: "Las seis reglas que cubren todo el juego.",
        },
        {
          type: "p",
          text: "Hay dos detalles que despistan a los principiantes. Primero, en las columnas **se alterna el color y el palo da igual**: el 8 de corazones y el 8 de diamantes pueden ir los dos sobre el 9 de tréboles. Segundo, el orden es fijo: la Reina va sobre el Rey, la Jota sobre la Reina y nada va sobre un As en las columnas. Los Ases van a las fundaciones.",
        },
        {
          type: "p",
          text: "Cuando el mazo se acaba, dale la vuelta al descarte y vuelve a ser el mazo. En el juego clásico, y en GameLake, puedes pasar por el mazo tantas veces como quieras. Algunos sistemas de puntuación, como el de Las Vegas, limitan las pasadas.",
        },
      ],
    },
    {
      heading: "Tu primera partida, movimiento a movimiento",
      blocks: [
        {
          type: "p",
          text: "Este es un reparto real del nivel Fácil de GameLake, que saca las cartas del mazo de una en una. Todos los movimientos de abajo se han comprobado con las reglas del propio juego, así que puedes seguirlo con una baraja o simplemente leerlo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Mazo" },
              { from: 1, to: 1, text: "Descarte" },
              { from: 3, to: 6, text: "Fundaciones" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "Un reparto nuevo de solitario. Las columnas 1 a 7 muestran boca arriba K♠, 7♠, A♠, J♥, J♣, Q♦ y A♣. Unas flechas mandan el As de picas y el As de tréboles a las fundaciones y la Reina de diamantes sobre el Rey de picas.",
          caption:
            "La posición inicial. Los dos Ases suben directamente a casa y la Reina roja encaja sobre el Rey negro.",
        },
        {
          type: "ol",
          items: [
            "**A♠ a una fundación.** Los Ases siempre suben enseguida. La columna 3 destapa un 5♥.",
            "**A♣ a una fundación.** La columna 7 destapa un 8♦.",
            "**Q♦ sobre K♠.** Reina roja sobre Rey negro. La columna 6 destapa un K♣.",
            "**J♣ sobre Q♦.** Jota negra sobre Reina roja, construyendo la escalera de la columna 1. La columna 5 destapa un 6♦.",
            "**7♠ sobre 8♦.** La columna 2 pierde su única carta boca abajo y muestra un 6♠.",
            "**6♦ sobre 7♠.** La escalera de la columna 7 crece a 8♦ 7♠ 6♦, y la columna 5 destapa un 6♣.",
            "**5♥ sobre 6♠.** La columna 3 destapa su última carta oculta, una J♠.",
          ],
        },
        {
          type: "p",
          text: "Siete movimientos, siete cartas ocultas destapadas y el mazo sin tocar. Ese es el hábito que hay que crear: **mira primero las columnas** y roba solo cuando ya no te ofrezcan nada.",
        },
        {
          type: "p",
          text: "Ahora no queda nada útil en la mesa (la Q♦ y la J♣ podrían pasar sobre el K♣, pero solo cambiarían de sitio), así que toca el mazo. La primera carta es el 7♥, que no tiene adónde ir: necesita un 8 negro y no hay ninguno a la vista. La siguiente es el 5♠, que va sobre el 6♦. Luego el 2♥, que espera a su As, y el 4♠, que va sobre el 5♥.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Mazo" },
              { from: 1, to: 1, text: "Descarte" },
              { from: 3, to: 6, text: "Fundaciones" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "La misma partida unos movimientos después. Los Ases de picas y de tréboles están en las fundaciones, el 2 de corazones está en el descarte, la columna 1 tiene K♠ Q♦ J♣, la columna 2 tiene 6♠ 5♥ 4♠ y la columna 7 tiene cinco cartas boca abajo bajo la escalera 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Nueve movimientos y cuatro robos después. El 2♥ espera a su As; la columna 7 todavía esconde cinco cartas, así que ahí es donde hay que excavar.",
        },
        {
          type: "p",
          text: "A partir de aquí la partida sigue igual: sigue sacando cartas del mazo, juega lo que encaje y, cada vez que aparezca una carta oculta, vuelve a mirar toda la mesa. Este reparto se puede ganar, como todos los de GameLake.",
        },
      ],
    },
    {
      heading: "Cómo termina una partida",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ganas** cuando las 52 cartas están en las fundaciones. En cuanto todas las cartas están boca arriba y el mazo vacío, lo demás es un trámite: en GameLake aparece un botón **Terminar** que manda todas las cartas a casa por ti.",
            "**Te atascas** cuando has pasado todo el mazo sin poder jugar ni una carta. Con cartas de verdad esa partida se ha acabado; en GameLake puedes deshacer movimientos y probar otro camino.",
          ],
        },
        {
          type: "tip",
          text: "¿Subiste una carta a una fundación demasiado pronto? En GameLake puedes arrastrarla de vuelta a una columna, algo que muchos principiantes no saben. A menudo es justo el movimiento que desbloquea una partida atascada.",
        },
      ],
    },
    {
      heading: "Jugar al solitario a solas con cartas de verdad",
      blocks: [
        {
          type: "p",
          text: "Las reglas son exactamente las mismas con una baraja de papel. Algunas cosas lo hacen más cómodo:",
        },
        {
          type: "ul",
          items: [
            "**Solapa las columnas** hacia abajo para poder leer todas las cartas boca arriba. Las cartas boca abajo pueden ir casi una encima de otra.",
            "**Sujeta el mazo en la mano** y ve pasando cartas al descarte de una en una (o de tres en tres para la versión difícil).",
            "**Ponte tus propias reglas de casa** antes de empezar: robar 1 o robar 3, y cuántas pasadas por el mazo te permites. Las dos opciones valen; solo no las cambies a mitad de partida.",
            "**No hay deshacer.** Con cartas de verdad cada movimiento es definitivo, así que piénsalo antes de hacer movimientos sin vuelta atrás, como subir una carta a una fundación.",
          ],
        },
        {
          type: "p",
          text: "No todos los repartos barajados se pueden ganar, ni jugando a la perfección, así que perder una partida con cartas de verdad no siempre es culpa tuya. Online, en GameLake, un programa comprueba antes cada reparto.",
        },
      ],
    },
    {
      heading: "Errores de principiante que debes evitar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Robar antes de revisar las columnas.** Primero los movimientos en la mesa, después el mazo.",
            "**Construir con el mismo color.** Un 5 rojo no puede ir sobre un 6 rojo, por mucho que tiente.",
            "**Vaciar una columna sin un Rey para ocuparla.** Solo un Rey puede usar ese hueco.",
            "**Olvidarte de las columnas de la derecha.** Son las que más cartas esconden, hasta seis en la columna 7.",
          ],
        },
        {
          type: "p",
          text: "¿Quieres más? [Cómo ganar al solitario](/es/guias/como-ganar-solitario/) tiene diez estrategias, desde elegir el Rey adecuado hasta cuándo no subir cartas a las fundaciones. ¿Prefieres un juego de cartas más difícil? Prueba el [Solitario Spider](/es/guias/como-jugar-solitario-spider/) o el [FreeCell](/es/guias/como-jugar-freecell/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega al solitario paso a paso?",
      "Reparte siete columnas (de 1 a 7 cartas, con la de arriba boca arriba) y deja 24 cartas como mazo. Sube los Ases a las fundaciones, construye las columnas bajando y alternando colores, destapa las cartas ocultas a medida que las liberas y roba del mazo cuando te quedes sin movimientos. Ordena cada palo del As al Rey para ganar.",
    ],
    [
      "¿Se puede poner cualquier carta en una columna vacía en el solitario?",
      "No. En el Klondike clásico solo un Rey, o una escalera que empiece por un Rey, puede ir a una columna vacía.",
    ],
    [
      "¿Importa el palo al construir las columnas?",
      "Solo importa el color. Se construye bajando y alternando colores, así que el 8 de corazones y el 8 de diamantes pueden ir los dos sobre un 9 negro. El palo solo importa en las fundaciones.",
    ],
    [
      "¿Cuántas veces se puede pasar el mazo en el solitario?",
      "En el solitario clásico, y en GameLake, tantas como quieras. Algunos sistemas de puntuación, como el de Las Vegas, te limitan a una o tres pasadas.",
    ],
    [
      "¿Se pueden bajar cartas de las fundaciones?",
      "Muchas versiones lo permiten, también GameLake: arrastra la carta de arriba de una fundación a una columna donde encaje. Algunas reglas de casa más estrictas no lo permiten con cartas de verdad.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
