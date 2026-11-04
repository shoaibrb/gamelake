import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spider-solitaire",
  slug: "como-jugar-solitario-spider",
  game: "spider",
  title: "Cómo jugar al Solitario Spider",
  seoTitle: "Cómo jugar al Solitario Spider: reglas y reparto | GameLake",
  description:
    "Reglas y reparto del Solitario Spider: dos barajas, diez columnas y 1, 2 o 4 palos. Cómo repartir, construir, mover escaleras y limpiar la mesa.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El Solitario Spider se juega con **dos barajas** (104 cartas). Reparte **54 cartas en diez columnas**, seis en cada una de las cuatro primeras y cinco en las otras seis, con solo la de arriba boca arriba; las otras **50** forman el mazo. Se construye bajando de número sobre cualquier palo, pero solo se mueven juntas las **escaleras del mismo palo**. Una escalera completa del **Rey al As de un palo** sale de la mesa, y ganas al completar las ocho.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [
        {
          type: "p",
          text: "El Spider se juega con dos barajas francesas normales de 52 cartas mezcladas, sin comodines. Hay tres versiones del juego, según cuántos palos estén en juego:",
        },
        {
          type: "ul",
          items: [
            "**1 palo:** las 104 cartas son picas (ocho series del As al Rey). La versión más fácil.",
            "**2 palos:** picas y corazones, cuatro series de cada uno.",
            "**4 palos:** dos barajas completas, dos series de cada palo. La clásica, y mucho más difícil.",
          ],
        },
        {
          type: "p",
          text: "Con cartas de verdad casi siempre se juega con 4 palos, ya que las otras versiones necesitan ocho series de picas. En pantalla puedes elegir cualquiera: en GameLake, **Fácil** es 1 palo, **Medio** 2 palos y **Difícil** 4 palos.",
        },
      ],
    },
    {
      heading: "Cómo repartir el Solitario Spider",
      blocks: [
        {
          type: "ol",
          items: [
            "Mezcla bien las dos barajas juntas.",
            "Reparte **diez columnas** de izquierda a derecha, todas boca abajo, dando vueltas a la fila una y otra vez hasta repartir **54 cartas**. Las cuatro primeras columnas acaban con **6 cartas** y las otras seis con **5**.",
            "Dale la vuelta a la **carta de arriba** de cada columna.",
            "Deja las **50 cartas** restantes boca abajo como mazo. Se repartirán en **cinco tandas de diez**, una carta en cada columna.",
            "Deja sitio para las escaleras terminadas. No hay fundaciones que ir llenando: las escaleras completas del Rey al As simplemente salen de la mesa.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Mazo: 50 cartas = 5 repartos de 10" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "Un reparto de Solitario Spider: el mazo de 50 cartas arriba a la izquierda y diez columnas debajo. Las columnas 1 a 4 tienen cinco cartas boca abajo y una boca arriba; las columnas 5 a 10 tienen cuatro boca abajo y una boca arriba. Las cartas boca arriba son Q, 8, 6, Q, J, 7, 4, 10, 4 y 5 de picas.",
          caption:
            "Un reparto real de 1 palo de GameLake: 6 cartas en cada una de las cuatro primeras columnas y 5 en las demás, 54 en total.",
        },
        {
          type: "tip",
          text: "Comprobación rápida: 4 × 6 + 6 × 5 = 54 en la mesa, y 104 − 54 = 50 en el mazo. Si tu mazo no tiene 50, a alguna columna le falta una carta.",
        },
      ],
    },
    {
      heading: "Las reglas",
      blocks: [
        {
          type: "h3",
          text: "Construir bajando",
        },
        {
          type: "p",
          text: "Puedes poner una carta boca arriba sobre cualquier carta que valga **un punto más**, sea del palo o del color que sea: un 7 de corazones sobre un 8 de picas está bien. Sobre un As no va nada, y un Rey solo puede ir a una columna vacía.",
        },
        {
          type: "h3",
          text: "Mover escaleras: solo del mismo palo",
        },
        {
          type: "p",
          text: "Esta es la regla que hace diferente al Spider. Puedes coger un grupo de cartas y moverlo de una vez, pero **solo si es una escalera de un mismo palo**, como 8♠ 7♠ 6♠. Una escalera mezclada como 9♥ 8♠ puede estar en una columna, pero no se puede mover en grupo: tendrías que mover antes el 8♠.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ se mueven juntas; el 9♥ corta la escalera",
          },
          alt: "La columna 1 tiene dos cartas boca abajo bajo 10♠, 9♥, 8♠ y 7♠. El 8♠ y el 7♠ están rodeados en verde y una flecha los lleva sobre el 9♠ de la columna 2. El 9♥ está rodeado en naranja.",
          caption:
            "El 8♠ y el 7♠ son del mismo palo, así que se mueven en pareja sobre el 9♠. El 9♥ es de otro palo, así que no puede ir con ellos.",
        },
        {
          type: "h3",
          text: "Destapar cartas y columnas vacías",
        },
        {
          type: "p",
          text: "Cuando quitas la última carta boca arriba de una columna, la carta boca abajo de debajo se da la vuelta. Cuando una columna se queda totalmente vacía, puede ir en ella **cualquier** carta o escalera del mismo palo, no solo un Rey como en el solitario clásico. Las columnas vacías son lo más útil del juego.",
        },
        {
          type: "h3",
          text: "Repartir del mazo",
        },
        {
          type: "p",
          text: "Cuando te quedes sin movimientos útiles, reparte diez cartas del mazo, **una boca arriba sobre cada columna**. No puedes repartir mientras haya una columna vacía, así que primero llena los huecos. (La única excepción, en GameLake, es al final del todo, cuando quedan menos de diez cartas en la mesa.) Con cinco repartos se acaba el mazo.",
        },
        {
          type: "h3",
          text: "Completar una escalera",
        },
        {
          type: "p",
          text: "En cuanto una columna termina con **las trece cartas de un mismo palo, del Rey al As**, esa escalera sale de la mesa. En GameLake sale volando sola. Hazlo ocho veces (8 × 13 = 104 cartas) y habrás ganado.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "Del K al A de un palo: la escalera sale de la mesa",
          },
          alt: "La columna 1 tiene una escalera de corazones del Rey al 6 sobre una carta boca abajo. La columna 2 tiene el 5, 4, 3, 2 y As de corazones, y una flecha los lleva sobre el 6 de corazones.",
          caption:
            "Mover del 5♥ al A♥ sobre el 6♥ completa del Rey al As de corazones, así que las trece cartas salen y la carta boca abajo se da la vuelta.",
        },
      ],
    },
    {
      heading: "1, 2 o 4 palos: ¿con cuál jugar?",
      blocks: [
        {
          type: "table",
          head: ["Palos", "En GameLake", "Cómo es"],
          rows: [
            [
              "1 palo",
              "Fácil",
              "Todas las escaleras son del mismo palo, así que todas se pueden mover. El mejor sitio para aprender los movimientos.",
            ],
            [
              "2 palos",
              "Medio y el Diario",
              "Tienes que mantener separadas las picas y los corazones para mover escaleras largas. El paso que la mayoría de jugadores encuentra más satisfactorio.",
            ],
            [
              "4 palos",
              "Difícil",
              "Las escaleras largas del mismo palo escasean, así que las columnas vacías y Deshacer importan mucho. Muchos repartos se pierden incluso jugando con cuidado.",
            ],
          ],
        },
        {
          type: "p",
          text: "El Spider se juega con cartas de verdad al menos desde mediados del siglo XX, y se hizo enormemente popular cuando Microsoft lo incluyó en Windows (primero en el paquete Plus! 98), con los mismos niveles de 1, 2 y 4 palos. Si eres nuevo, empieza con 1 palo: las reglas son las mismas, solo hay menos que desenredar.",
        },
      ],
    },
    {
      heading: "Cómo termina la partida",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ganas** cuando las ocho escaleras han salido de la mesa.",
            "**Te atascas** cuando el mazo está vacío y ningún movimiento ayuda. Con cartas de verdad ahí se acaba; en GameLake puedes deshacer hasta 40 movimientos y probar otro camino.",
          ],
        },
        {
          type: "p",
          text: "En GameLake, toca una carta para mandarla al mejor sitio (primero a una carta del mismo palo) o arrástrala. Con **Enséñame**, Hops marca un buen movimiento y te dice por qué, por ejemplo porque destapa una carta oculta o vacía una columna. También puedes activar el Aspecto clásico para jugar sobre un tapete verde. Cuando conozcas las reglas, lee [estrategia para el Solitario Spider](/es/guias/estrategia-solitario-spider/) para ganar más partidas.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se reparte el Solitario Spider?",
      "Mezcla dos barajas y reparte 54 cartas en diez columnas: 6 cartas en cada una de las cuatro primeras y 5 en las otras seis. Dale la vuelta a la carta de arriba de cada columna y guarda las otras 50 como mazo, para repartirlas de diez en diez.",
    ],
    [
      "¿Se puede mover cualquier escalera en el Solitario Spider?",
      "No. Puedes poner cualquier carta sobre otra que valga un punto más, pero solo se pueden mover juntas las escaleras del mismo palo. Las escaleras de palos mezclados hay que deshacerlas carta a carta.",
    ],
    [
      "¿Qué puede ir en una columna vacía en el Spider?",
      "Cualquier carta o escalera del mismo palo. A diferencia del solitario clásico, no tiene por qué ser un Rey.",
    ],
    [
      "¿Por qué no puedo repartir cartas nuevas en el Solitario Spider?",
      "Todas las columnas necesitan al menos una carta antes de repartir. Mueve primero una carta o una escalera a la columna vacía y luego reparte.",
    ],
    [
      "¿El Solitario Spider es más difícil que el solitario normal?",
      "Con 1 palo suele ser más fácil. Con 2 o 4 palos es más difícil, porque solo se mueven juntas las escaleras del mismo palo y no puedes ver qué traerán los cinco repartos.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
