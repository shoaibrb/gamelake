import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "trucos-bubble-shooter",
  game: "bubbleshooter",
  title: "Trucos de Bubble Shooter: cómo superar todos los niveles",
  seoTitle: "Trucos de Bubble Shooter para superar niveles | GameLake",
  description:
    "Supera Bubble Shooter con menos disparos: tira racimos, rebota en las paredes, libera farolillos, usa especiales y potenciadores y logra 3 estrellas.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "Para superar un nivel de Bubble Shooter, **apunta a las burbujas que sostienen racimos grandes**: explótalas y todo lo que cuelga debajo cae de golpe, por muchos más puntos. **Rebota los disparos en las paredes** para llegar a huecos a los que no llegas de frente, **cambia** de burbuja cuando el color actual no encaje y **juega para el objetivo del nivel**, porque cada nivel te da un número limitado de disparos.",
  sections: [
    {
      heading: "Cómo funciona un nivel",
      blocks: [
        {
          type: "p",
          text: "Apuntas con el lanzador desde abajo y disparas una burbuja cada vez. Se pega donde toca otra burbuja o el techo. Si se junta con un grupo de **tres o más del mismo color**, todo el grupo explota, y las burbujas que ya no están unidas al techo caen en los cestos de puntos de abajo. Cada nivel tiene un objetivo (limpiar el tablero, liberar los farolillos atrapados, tirar cierto número de burbujas o lograr una puntuación) y un número fijo de disparos, que se ve arriba a la derecha. Si te quedas sin disparos o una burbuja cruza la línea de abajo, vuelves a intentar el nivel.",
        },
        {
          type: "p",
          text: "En GameLake cada color tiene además su propio símbolo (corazón, estrella, hoja, gota, luna y flor), así que también puedes juntar por forma, no solo por color.",
        },
      ],
    },
    {
      heading: "1. Tira racimos en lugar de solo explotar",
      blocks: [
        {
          type: "p",
          text: "Explotar tres burbujas quita tres. Explotar las tres de las que **cuelga** un racimo entero puede quitar quince. Antes de cada disparo, busca grupitos de un color cerca de arriba de los que depende todo lo de debajo. Son tus mejores objetivos, aunque sea más fácil darle a un grupo más grande del mismo color más abajo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "aab..dd..",
              "ab...bff",
              "cc...eecc",
              "d....ab.",
              "......a..",
            ],
            shooter: "d",
            next: "e",
            target: "0,4",
            pop: ["0,4", "0,5", "0,6"],
            fall: [
              "1,5",
              "1,6",
              "1,7",
              "2,5",
              "2,6",
              "2,7",
              "2,8",
              "3,5",
              "3,6",
              "4,6",
            ],
          },
          alt: "Un tablero de Bubble Shooter. Se dispara una burbuja azul recta hacia el techo, junto a dos burbujas azules. Un racimo de diez burbujas de otros colores cuelga de esas dos azules, a la derecha.",
          caption:
            "Dispara la azul recta hacia arriba junto a las dos azules del techo. Explotan tres (lima) y caen las diez burbujas que colgaban de ellas (naranja).",
        },
        {
          type: "p",
          text: "Además vale más. En GameLake cada burbuja que explota da 50 puntos, mientras que cada burbuja que cae da 80 **más** el cesto en el que cae (de 100 a 500). El disparo de arriba da al menos 150 por las explosiones y 1800 por las diez que caen; explotar tres burbujas sueltas en otro sitio daría 150.",
        },
      ],
    },
    {
      heading: "2. Rebota los disparos en las paredes",
      blocks: [
        {
          type: "p",
          text: "Las paredes laterales son tus mejores amigas. Una burbuja que rebota en una pared llega en ángulo, así que puede alcanzar huecos escondidos detrás de otras burbujas o bajo un saliente. La línea de mira muestra el rebote: en Fácil llega hasta donde se pega la burbuja, mientras que en Medio y Difícil es más corta y el resto lo calculas tú.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "bbcceeddf",
              "bcceedfd",
              "baaedeff.",
              "..dfeb..",
              "..edfe...",
              "..ce.d..",
            ],
            shooter: "a",
            next: "c",
            target: "3,1",
            bounce: "left",
            pop: ["2,1", "2,2", "3,1"],
          },
          alt: "Una burbuja rosa rebota en la pared izquierda y sube hasta un hueco pequeño bajo dos burbujas rosas del lado izquierdo. Un disparo recto a ese hueco chocaría con las burbujas que cuelgan en el centro.",
          caption:
            "El hueco bajo las dos rosas está escondido detrás de las burbujas del centro. Rebotando en la pared izquierda, la rosa entra y explotan tres.",
        },
        {
          type: "tip",
          text: "Cuanto más cerca de la pared está tu objetivo, más arriba en la pared tiene que ser el rebote. Para un objetivo más hacia dentro, rebota más abajo. En el móvil, desliza el pulgar por la franja de abajo para ajustar el ángulo sin tapar la línea de mira.",
        },
      ],
    },
    {
      heading: "3. Usa el cambio y piensa dos burbujas por delante",
      blocks: [
        {
          type: "p",
          text: "Siempre ves la siguiente burbuja junto al lanzador. Toca el lanzador (o pulsa S) para disparar esa primero. Antes de disparar, mira las dos: si el color actual no tiene un buen sitio pero el siguiente sí, cambia. Si las dos encajan, juega la que prepara a la otra, por ejemplo coloca ahora una azul para que la próxima azul explote un grupo.",
        },
      ],
    },
    {
      heading: "4. Juega para el objetivo",
      blocks: [
        {
          type: "ul",
          items: [
            "**Libera los farolillos:** una burbuja de farolillo nunca encaja con un color, así que solo queda libre cuando cae. Busca las burbujas que la unen al techo y córtalas. Los farolillos suelen estar arriba, así que un rebote hasta la fila de arriba suele ser lo más rápido.",
            "**Tira burbujas:** solo cuentan las que caen, no las que explotan. Olvídate de las explosiones fáciles y ve a por los enlaces que sostienen racimos grandes.",
            "**Logra puntos:** tira racimos sobre el cesto del medio y mantén el combo. Cada disparo que te sobra al llegar a la puntuación da 150 más.",
            "**Limpia el tablero:** acaba con los colores. Cuando desaparece la última burbuja de un color, deja de salir en el lanzador.",
          ],
        },
      ],
    },
    {
      heading: "5. Saca partido a las burbujas especiales",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bomba:** estalla cuando tu disparo la toca o cuando explota una burbuja a su lado, y limpia dos anillos a su alrededor. Hazla estallar donde además suelte un racimo y te llevas también la caída.",
            "**Arcoíris:** se une a cualquier color, así que es un trío gratis para lo que tengas en el lanzador. Guárdala para un color que no tenga otro sitio.",
            "**Estrella:** golpéala con el color que más abunda en el tablero y todas las burbujas de ese color explotan a la vez.",
            "**Hielo:** una burbuja congelada no encaja hasta que explota algo a su lado. Descongélala primero o trátala como una pared por ahora.",
            "**Encadenada:** sigue colgada aunque la sueltes. Explota algo a su lado para romper la cadena antes de contar con una gran caída debajo.",
          ],
        },
      ],
    },
    {
      heading: "6. Guarda los potenciadores para los niveles difíciles",
      blocks: [
        {
          type: "p",
          text: "Los potenciadores se ganan, nunca se compran: por terminar un nivel con 3 estrellas por primera vez, por cada 5.º nivel y por el diario. Así que úsalos donde cuenten. Una **Bola de fuego** lanzada por la parte más gruesa de un nivel de jefe quema todo un carril y rebota en las paredes. Una **Bomba** en medio de un montón limpia un anillo de colores mezclados. Un **Arcoíris** colocado entre varios grupos de color los explota todos. La **Mira larga** muestra la línea de mira completa y dónde cae la burbuja durante 4 disparos, ideal para una serie de rebotes difíciles en Medio o Difícil.",
        },
        {
          type: "tip",
          text: "En el ordenador, las teclas del 1 al 4 cargan los potenciadores, así no tienes que apartar la vista del tablero.",
        },
      ],
    },
    {
      heading: "7. Adelántate al techo",
      blocks: [
        {
          type: "p",
          text: "En niveles más avanzados todo el tablero baja una fila cada pocos disparos, y **todos los disparos cuentan**, también los que explotan algo:",
        },
        {
          type: "table",
          head: ["Modo", "Colores", "El techo baja", "Línea de mira"],
          rows: [
            ["Fácil", "3, hasta 5", "Desde el nivel 20, al principio cada 14 disparos", "Completa"],
            ["Medio", "4, hasta 6", "Desde el nivel 8, al principio cada 11 disparos", "Más corta"],
            ["Difícil", "5, hasta 6", "Desde el nivel 1, al principio cada 9 disparos", "Corta"],
          ],
          caption:
            "El techo baja un poco más rápido según avanzan los niveles, y aún más en los niveles de jefe.",
        },
        {
          type: "p",
          text: "Vigila tus burbujas **más bajas**, no la media. Una tira larga colgando por el centro llega a la línea mucho antes que el resto del tablero. Cuando se acerca una bajada, gasta un disparo en quitar lo que cuelga más bajo, aunque no sea tu mejor disparo para puntuar.",
        },
      ],
    },
    {
      heading: "8. Más estrellas: combos, cestos y disparos de sobra",
      blocks: [
        {
          type: "p",
          text: "Ganar da una estrella; la barra de estrellas de arriba muestra la puntuación para la segunda y la tercera. Tres cosas te hacen subir. **Combos:** cada disparo seguido que explota algo multiplica sus puntos (×1,25, ×1,5 y hasta el doble), así que evita disparos perdidos. **Cestos:** los racimos que tiras por el centro caen en el cesto de 500. **Disparos de sobra:** cada disparo que te queda al ganar da 150, y limpiar todo el tablero suma 1000.",
        },
      ],
    },
    {
      heading: "Errores frecuentes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Explotar el grupo más fácil** en lugar del que sostiene un racimo.",
            "**Olvidarse del objetivo,** por ejemplo explotar burbujas de abajo en un nivel de farolillos.",
            "**Disparar siempre recto por el centro,** lo que amontona burbujas en el medio y las lleva antes a la línea.",
            "**No mirar la siguiente burbuja** antes de disparar la actual.",
            "**Contar con una burbuja de hielo o encadenada** antes de explotar algo a su lado.",
          ],
        },
        {
          type: "p",
          text: "Empieza en Fácil, donde la línea de mira muestra exactamente dónde se pegará la burbuja, para practicar los rebotes. Luego pasa a Medio y Difícil, donde la línea es más corta y tienes que calcular el rebote tú. Si te atascas, toca **Enséñame** y Hops te muestra el mejor tiro. Si te gusta este tipo de puzle, prueba después nuestros [trucos de Block Puzzle](/es/guias/trucos-block-puzzle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se gana en Bubble Shooter?",
      "Cumple el objetivo del nivel antes de quedarte sin disparos y antes de que una burbuja cruce la línea de abajo. Apunta a las burbujas que sostienen grupos grandes para que caigan racimos enteros de una vez.",
    ],
    [
      "¿Cuál es la mejor estrategia en Bubble Shooter?",
      "Tira racimos explotando las burbujas de las que cuelgan, usa los rebotes en las paredes para llegar a huecos escondidos, cambia de burbuja cuando el color actual no encaje y juega siempre para el objetivo del nivel.",
    ],
    [
      "¿Cómo se rebota en Bubble Shooter?",
      "Apunta a una pared lateral en vez de a las burbujas. La burbuja rebota con el mismo ángulo y así llega a huecos detrás de otras burbujas. La línea de puntos de GameLake muestra el rebote.",
    ],
    [
      "¿Las burbujas que caen dan más puntos?",
      "Sí. En GameLake una burbuja que explota da 50 puntos, mientras que una que cae da 80 más el cesto en el que cae, desde 100 en los lados hasta 500 en el centro.",
    ],
    [
      "¿Cómo libero los farolillos?",
      "Corta lo que los sostiene. Una burbuja de farolillo nunca encaja con un color, así que explota las burbujas que la unen al techo y caerá libre.",
    ],
    [
      "¿Cuándo debo usar un potenciador?",
      "En los niveles que no puedes superar sin uno, como los niveles de jefe. Los potenciadores solo se ganan jugando, así que guárdalos para donde una Bola de fuego o una Bomba limpie mucho de golpe.",
    ],
    [
      "¿Se puede jugar a Bubble Shooter sin distinguir colores?",
      "Sí. Cada color tiene su propio símbolo, así que las personas daltónicas pueden juntar las burbujas por forma.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
