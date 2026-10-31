import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-2048",
  slug: "como-ganar-2048",
  game: "2048",
  title: "Cómo ganar en 2048: la estrategia de la esquina",
  seoTitle: "Cómo ganar en 2048: trucos y estrategia | GameLake",
  description:
    "Gana en 2048 con la estrategia de la esquina: tu ficha mayor en una esquina, una cadena en serpiente por el borde y sin el movimiento que la rompe.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganar en 2048, mantén tu ficha más grande en **una esquina** y construye una cadena de fichas cada vez más pequeñas que serpentee desde ella por el borde. Desliza casi siempre en las **dos direcciones** que empujan hacia esa esquina, usa una tercera solo cuando no tengas más remedio y evita la cuarta, porque saca de ahí tu ficha grande. Mantén llena la fila del borde para que no se pueda deslizar.",
  sections: [
    {
      heading: "Por qué funciona la estrategia de la esquina",
      blocks: [
        {
          type: "p",
          text: "Cada movimiento añade un 2 o un 4 nuevo al tablero, y solo se pueden unir fichas iguales. El problema son las fichas grandes: tardan mucho en encontrar pareja y, mientras esperan, ocupan sitio. Si están en el centro, dividen el tablero en huecos pequeños donde las fichas nuevas se quedan atascadas.",
        },
        {
          type: "p",
          text: "Pon la ficha más grande en una esquina y solo tocará a dos vecinas. Coloca a su lado, en orden, las siguientes más grandes, y cada unión que hagas alimentará la cadena: un 64 nuevo se une con el 64 del final de la fila, ese 128 se une con el 128 de al lado, y así hasta que todo rueda hacia la esquina. El resto del tablero queda libre para las fichas pequeñas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 0, 0, 0],
              [2, 0, 0, 2],
              [4, 8, 16, 32],
              [512, 256, 128, 64],
            ],
            chain: [
              "1,0",
              "2,0",
              "2,1",
              "2,2",
              "2,3",
              "3,3",
              "3,2",
              "3,1",
              "3,0",
            ],
            good: ["3,0"],
          },
          alt: "Un tablero de 4 por 4. La fila de abajo dice 512, 256, 128, 64 de izquierda a derecha. La fila de encima dice 4, 8, 16, 32. Encima del 4 hay un 2. Una línea va desde el 2, baja por el 4, sigue a la derecha hasta el 32, baja al 64 y recorre la fila de abajo hacia la izquierda hasta el 512 de la esquina inferior izquierda, que está rodeado.",
          caption:
            "Un tablero sano: el 512 está en la esquina y las fichas serpentean desde él, cada una la mitad que la anterior.",
        },
      ],
    },
    {
      heading: "Paso 1: elige una esquina y dos direcciones",
      blocks: [
        {
          type: "p",
          text: "Vale cualquier esquina; lo importante es mantener la que elijas durante toda la partida. Esta guía usa la esquina **inferior izquierda**, así que tus dos deslizamientos principales son **abajo** e **izquierda**. Ahora cada dirección tiene su función:",
        },
        {
          type: "table",
          head: ["Deslizar", "Cuándo usarlo (esquina inferior izquierda)"],
          rows: [
            ["Abajo", "Movimiento principal. Mantiene llena la fila de abajo."],
            ["Izquierda", "Movimiento principal. Empuja la fila de abajo hacia la esquina."],
            [
              "Derecha",
              "Solo cuando abajo e izquierda no mueven nada, y solo si la fila de abajo está llena.",
            ],
            ["Arriba", "Último recurso. Levanta toda la fila de abajo del borde."],
          ],
        },
        {
          type: "p",
          text: "Alterna abajo e izquierda casi siempre. Cuando ninguno de los dos mueva nada, tendrás que usar la derecha. Deslizar a la derecha es seguro cuando la fila de abajo está **llena y no tiene vecinas iguales**, porque una fila llena sin nada que unir no puede moverse de lado. Si la fila de abajo tiene un hueco, la derecha saca tu ficha grande de la esquina.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [0, 0, 0, 2],
                  [0, 4, 8, 2],
                  [512, 256, 128, 64],
                ],
                swipe: "right",
                after: true,
                good: ["3,0"],
              },
              alt: "Después de deslizar a la derecha con la fila de abajo llena, la fila de abajo sigue diciendo 512, 256, 128, 64. Solo se han movido a la derecha las fichas pequeñas de encima.",
              caption:
                "Fila de abajo llena: deslizar a la derecha solo mueve las fichas pequeñas. El 512 no se mueve.",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 2],
                  [0, 0, 4, 8],
                  [2, 4, 16, 32],
                  [0, 0, 512, 256],
                ],
                swipe: "right",
                after: true,
                bad: ["3,2"],
              },
              alt: "Después de deslizar a la derecha con dos huecos en la fila de abajo, el 512 y el 256 se han ido hacia la derecha y la esquina inferior izquierda ha quedado vacía.",
              caption:
                "Huecos en la fila de abajo: el mismo deslizamiento saca el 512 de su esquina.",
            },
          ],
        },
      ],
    },
    {
      heading: "Paso 2: construye la cadena en serpiente",
      blocks: [
        {
          type: "p",
          text: "Llena la fila de abajo en orden descendente desde la esquina: la más grande, luego la mitad, luego la mitad otra vez. Cuando la fila de abajo esté llena, sigue en la fila de encima, pero **cambiando de sentido** para que la cadena se doble como una serpiente: la fila de encima empieza sobre la ficha más pequeña de abajo y va disminuyendo de vuelta hacia el lado de tu esquina.",
        },
        {
          type: "p",
          text: "Ese zigzag es lo que hace que las uniones caigan en cascada. Consigue una ficha igual a la del final de la cadena y toda la fila puede ir cayendo hacia la esquina, un deslizamiento cada vez:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 64],
                  [512, 256, 128, 64],
                ],
                swipe: "down",
                good: ["2,3", "3,3"],
              },
              alt: "La fila de abajo dice 512, 256, 128, 64 y hay un segundo 64 justo encima del último. Los dos 64 están rodeados.",
              caption: "Dos 64 se encuentran al final de la cadena. Desliza abajo...",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 0],
                  [1024, 0, 0, 0],
                ],
                good: ["3,0"],
              },
              alt: "Ahora la fila de abajo tiene un solo 1024 en la esquina.",
              caption:
                "...y luego izquierda, izquierda, izquierda: el 128, el 256 y el 512 se unen uno tras otro hasta formar un 1024 (sin contar las fichas nuevas).",
            },
          ],
        },
        {
          type: "tip",
          text: "Antes de cada deslizamiento, mira el **final** de tu cadena, no la esquina. La ficha del final es la que vas a alimentar después. Trabaja para conseguir su gemela cerca, en la fila de encima.",
        },
      ],
    },
    {
      heading: "Paso 3: movimientos que debes evitar",
      blocks: [
        {
          type: "ul",
          items: [
            "**La cuarta dirección.** Con la esquina inferior izquierda, arriba levanta toda la fila de abajo, y puede caer una ficha nueva en la esquina vacía. Úsala solo cuando sea el único movimiento posible.",
            "**Deslizar a la derecha con huecos en la fila de abajo.** Aparta la ficha grande (mira el diagrama de arriba). Si puedes, llena antes el hueco deslizando abajo.",
            "**Perseguir uniones en el centro.** Una unión que no alimenta la cadena suele desordenar las fichas y llenar el espacio que necesitas.",
            "**Dejar una ficha pequeña dentro de la cadena.** Un 2 encajado entre un 256 y un 128 bloquea la cascada hasta que lo quites.",
            "**Deslizar con el piloto automático.** Repetir abajo-izquierda-abajo-izquierda funciona un rato y luego llena el tablero de fichas sueltas. Ve más despacio cuando el tablero esté medio lleno.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 2, 0, 0],
              [4, 0, 2, 0],
              [8, 16, 4, 32],
              [512, 256, 2, 128],
            ],
            good: ["3,0"],
            bad: ["3,2"],
          },
          alt: "La fila de abajo dice 512, 256, 2, 128. El 2 está rodeado en naranja porque está dentro de la cadena.",
          caption:
            "Un 2 atrapado rompe la cadena. Hazlo crecer rápido (de 2 a 4 a 8...) o bloqueará todas las uniones que tiene detrás.",
        },
      ],
    },
    {
      heading: "Paso 4: cómo recuperarte cuando algo sale mal",
      blocks: [
        {
          type: "p",
          text: "Incluso los buenos jugadores se ven obligados a hacer un mal deslizamiento. Lo que importa es el siguiente movimiento:",
        },
        {
          type: "ol",
          items: [
            "**¿Tu ficha grande ha salido de la esquina?** Desliza enseguida hacia la esquina, antes de que caiga ahí una ficha nueva. A menudo vuelve a su sitio.",
            "**¿Ha caído una ficha pequeña en tu esquina?** Que no cunda el pánico. Haz crecer esa ficha con las de al lado hasta que sea igual que su vecina, o cambia a la esquina de al lado si tu ficha grande se ha movido ahí. Cambiar de esquina una vez está bien; cambiar una y otra vez, no.",
            "**¿La cadena se ha roto por una ficha atascada?** Consigue la gemela de esa ficha en la fila de encima y únela hacia abajo. Arregla la cadena desde el extremo más cercano al problema.",
            "**¿El tablero está casi lleno?** Busca el movimiento que une más fichas, aunque no sea una de tus dos direcciones principales. Cuando estás a punto de perder, el espacio vale más que el orden.",
          ],
        },
        {
          type: "p",
          text: "En **Fácil** y **Medio** de GameLake, **Deshacer** anula tu último movimiento. Úsalo para volver atrás tras un deslizamiento que saque tu ficha grande. Difícil y el Diario no tienen deshacer, así que premian jugar con calma.",
        },
      ],
    },
    {
      heading: "¿Cuánto se tarda en llegar a 2048?",
      blocks: [
        {
          type: "p",
          text: "Cada movimiento añade solo un 2 o un 4 (un 4 más o menos una vez de cada diez), así que las fichas del tablero suman unos 2,2 más después de cada movimiento. Para tener una ficha de 2048 necesitas al menos 2048 en el tablero, lo que significa **entre 900 y 1000 movimientos más o menos**. Por eso la paciencia y un patrón constante ganan a los deslizamientos ingeniosos.",
        },
        {
          type: "p",
          text: "Cada unión suma el valor de la ficha nueva, así que construir una ficha de 2048 a partir de 2 vale por sí solo unos 20 000 puntos. Si tu puntuación anda cerca de 20 000, estás cerca.",
        },
      ],
    },
    {
      heading: "Practicar en GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Tablero", "Deshacer"],
          rows: [
            ["Fácil", "5×5", "Sí, tu último movimiento"],
            ["Medio", "4×4", "Sí, tu último movimiento"],
            ["Difícil", "4×4", "No"],
            ["Diario", "4×4, las mismas fichas nuevas para todos", "No"],
          ],
        },
        {
          type: "p",
          text: "Empieza en Fácil: el tablero de 5×5 tiene nueve casillas más, así que puedes practicar la esquina y la cadena sin que te aplaste. Pasa a Medio cuando llegues a 2048 ahí. Cuando consigas 2048, puedes pulsar **Seguir** e ir a por 4096 con exactamente el mismo método. ¿Prefieres las fichas beis del original? Activa el **Aspecto clásico**.",
        },
        {
          type: "p",
          text: "¿Eres nuevo en el juego? Empieza por [cómo jugar a 2048](/es/guias/como-jugar-2048/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia para 2048?",
      "Mantén tu ficha más grande en una esquina, coloca las siguientes más grandes a lo largo del borde en orden descendente, como una serpiente, y desliza casi siempre en las dos direcciones que empujan hacia esa esquina.",
    ],
    [
      "¿Qué esquina es mejor en 2048?",
      "Ninguna es mejor que las demás. Lo que importa es elegir una y no cambiarla, para saber siempre qué dos direcciones son seguras.",
    ],
    [
      "¿Hacia dónde no hay que deslizar nunca en 2048?",
      "Hacia el lado que aparta tu ficha grande de su borde. Con la esquina inferior izquierda, es arriba. Úsalo solo cuando no haya ningún otro movimiento posible.",
    ],
    [
      "¿Se puede ganar siempre en 2048?",
      "No. Las fichas nuevas aparecen en sitios al azar, así que una partida puede torcerse aunque juegues bien. Aun así, la estrategia de la esquina gana muchas más veces que deslizar al azar.",
    ],
    [
      "¿Cuántos movimientos hacen falta para llegar a 2048?",
      "Entre 900 y 1000 más o menos. Cada movimiento añade solo un 2 o un 4, y las fichas del tablero tienen que sumar al menos 2048.",
    ],
    [
      "¿Se puede seguir jugando después de 2048?",
      "Sí. En GameLake, pulsa Seguir cuando aparezca la ficha de 2048 y ve a por 4096 con la misma esquina y la misma cadena.",
    ],
  ],
  related: ["how-to-play-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
