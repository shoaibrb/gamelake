import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "trucos-bubble-shooter",
  game: "bubbleshooter",
  title: "Trucos de Bubble Shooter: cómo superar todos los niveles",
  seoTitle: "Trucos de Bubble Shooter para superar niveles | GameLake",
  description:
    "Supera los niveles de Bubble Shooter con menos disparos: tira racimos enteros, rebota en las paredes, cambia de burbuja y adelántate a la bajada del techo.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para superar un nivel de Bubble Shooter, **apunta a las burbujas que sostienen racimos grandes**: explótalas y todo lo que cuelga debajo cae de golpe, por el doble de puntos. **Rebota los disparos en las paredes** para llegar a huecos a los que no llegas de frente, **cambia** a la siguiente burbuja cuando el color actual no encaje y no dejes que las burbujas del centro bajen, porque **el techo baja una fila cada pocos disparos**.",
  sections: [
    {
      heading: "Cómo funciona un nivel",
      blocks: [
        {
          type: "p",
          text: "Apuntas con el lanzador de abajo y disparas las burbujas de una en una. Cada burbuja se pega donde toca otra burbuja o el techo. Si se une a un grupo de **tres o más del mismo color**, todo el grupo explota. Las burbujas que después ya no estén unidas al techo también caen. Explota todas las burbujas para ganar; si una burbuja acaba por debajo de la línea discontinua de abajo, se acaba la partida.",
        },
        {
          type: "p",
          text: "En GameLake cada color tiene además su propio símbolo (corazón, estrella, hoja, gota, luna y flor), así que puedes juntarlas por la forma además de por el color.",
        },
      ],
    },
    {
      heading: "1. Tira racimos en lugar de solo explotar",
      blocks: [
        {
          type: "p",
          text: "Explotar tres burbujas quita tres. Explotar las tres de las que **cuelga** todo un racimo puede quitar quince. Antes de cada disparo, busca grupitos de un color cerca de arriba de los que depende todo lo de debajo. Esos son tus mejores objetivos, aunque haya un grupo más grande del mismo color más fácil de alcanzar más abajo.",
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
          alt: "Un tablero de Bubble Shooter. Se dispara una burbuja azul hacia arriba, hasta el techo, junto a dos burbujas azules. De esas dos azules cuelga, a la derecha, un racimo de diez burbujas de otros colores.",
          caption:
            "Dispara la azul hacia arriba, junto a las dos azules del techo. Explotan tres (verde) y caen las diez burbujas que colgaban de ellas (naranja).",
        },
        {
          type: "p",
          text: "Además, vale más. En GameLake cada burbuja que explota da 10 puntos y cada burbuja que cae 20, y tirar seis o más de un disparo suma un bonus de 10 más por cada una. El disparo de arriba vale 330 puntos antes del multiplicador de dificultad; explotar tres burbujas sueltas en otro sitio valdría 30.",
        },
      ],
    },
    {
      heading: "2. Rebota los disparos en las paredes",
      blocks: [
        {
          type: "p",
          text: "Las paredes de los lados son tus mejores aliadas. Una burbuja que rebota en una pared entra en ángulo, así que puede llegar a huecos escondidos detrás de otras burbujas o debajo de un saliente. La línea de puntería de GameLake muestra el rebote: alinéala, mira dónde termina la línea de puntos y dispara.",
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
          alt: "Una burbuja rosa rebota en la pared izquierda y sube hasta un pequeño hueco debajo de dos burbujas rosas del lado izquierdo. Un disparo recto hacia ese hueco chocaría con las burbujas que cuelgan en el centro.",
          caption:
            "El hueco bajo las dos rosas está escondido detrás de las burbujas del centro. Rebotando en la pared izquierda, la rosa se cuela y explotan tres.",
        },
        {
          type: "tip",
          text: "Cuanto más cerca de la pared esté tu objetivo, más arriba en la pared tiene que ser el rebote. Para un objetivo más hacia dentro, rebota más abajo.",
        },
      ],
    },
    {
      heading: "3. Usa el cambio y piensa dos burbujas por delante",
      blocks: [
        {
          type: "p",
          text: "Siempre puedes ver la siguiente burbuja junto al lanzador. Toca el lanzador (o pulsa Cambiar) para disparar esa primero. Antes de disparar, mira las dos: si el color actual no tiene ningún buen sitio pero el siguiente sí, cambia. Si las dos encajan, juega la que prepara la otra; por ejemplo, coloca ahora una azul para que la siguiente azul explote un grupo.",
        },
      ],
    },
    {
      heading: "4. Deja las burbujas incómodas donde no molesten",
      blocks: [
        {
          type: "p",
          text: "A veces no encaja ninguna de las dos. No la dispares al centro del tablero, donde añade un color suelto que estorba los siguientes disparos y cuelga más abajo. Ponla junto a burbujas de su mismo color, donde forme una pareja que explotará más adelante, o contra los lados, fuera de los caminos principales.",
        },
      ],
    },
    {
      heading: "5. Adelántate al techo",
      blocks: [
        {
          type: "p",
          text: "Cada pocos disparos, todo el tablero baja una fila. Los puntos bajo el lanzador hacen la cuenta atrás de los disparos que quedan hasta la siguiente bajada. En GameLake **cuentan todos los disparos**, también los que explotan algo, así que la bajada siempre acaba llegando:",
        },
        {
          type: "table",
          head: [
            "Modo",
            "Colores",
            "El techo baja cada",
            "Línea de puntería",
            "Puntos",
          ],
          rows: [
            ["Fácil", "4", "10 disparos", "Completa", "×1"],
            ["Medio", "5", "7 disparos", "Más corta", "×2"],
            ["Difícil", "6", "6 disparos", "Corta", "×3"],
            ["Diario", "5", "7 disparos", "Más corta", "×2"],
          ],
          caption:
            "En qué se diferencian los modos. Menos colores significa grupos del mismo color más grandes.",
        },
        {
          type: "p",
          text: "Vigila tus burbujas **más bajas**, no la media. Una sola tira larga que cuelga por el centro llega a la línea mucho antes que el resto del tablero. Cuando la cuenta atrás esté baja, gasta un disparo en quitar lo que cuelgue más abajo, aunque no sea tu disparo que más puntos da.",
        },
      ],
    },
    {
      heading: "6. Acaba con los colores",
      blocks: [
        {
          type: "p",
          text: "El lanzador solo carga colores que siguen en el tablero. Cuando eliminas la última burbuja de un color, ese color deja de salir, así que cada disparo tiene más posibilidades de encajar con algo. Al final de un nivel, ve a por los colores a los que les quedan pocas burbujas: quitarlos facilita el resto del nivel.",
        },
      ],
    },
    {
      heading: "7. Menos disparos, más estrellas",
      blocks: [
        {
          type: "p",
          text: "Cuando limpias el tablero consigues un bonus de 500 puntos (por el multiplicador del modo) y hasta tres estrellas. Las estrellas dependen de cuántos disparos has usado comparado con cuántas burbujas había al principio, así que tirar racimos grandes es lo que te da la tercera estrella. Los disparos que solo añaden burbujas al tablero te cuestan dos veces: una en estrellas y otra en tiempo antes de que baje el techo.",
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
            "**Disparar siempre recto por el centro,** lo que amontona burbujas en medio y las acerca a la línea más rápido que nada.",
            "**No mirar la siguiente burbuja** antes de disparar la actual.",
            "**Olvidarte de la cuenta atrás** y dejar que una bajada del techo empuje una tira baja más allá de la línea.",
          ],
        },
        {
          type: "p",
          text: "Empieza en Fácil, donde la línea de puntería muestra exactamente dónde se pegará la burbuja, para practicar los rebotes. Luego sube a Medio y Difícil, donde la línea es más corta y tienes que calcular tú el rebote. Si te gusta este tipo de juego, prueba después nuestros [trucos de Block Puzzle](/es/guias/trucos-block-puzzle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se gana en Bubble Shooter?",
      "Explota todas las burbujas del tablero antes de que alguna cruce la línea de abajo. Apunta a las burbujas que sostienen grupos grandes para que caigan racimos enteros de golpe.",
    ],
    [
      "¿Cuál es la mejor estrategia en Bubble Shooter?",
      "Tira racimos explotando las burbujas de las que cuelgan, rebota en las paredes para llegar a huecos escondidos, cambia de burbuja cuando el color actual no encaje y mantén las burbujas más bajas lejos de la línea.",
    ],
    [
      "¿Cómo se hacen rebotes en Bubble Shooter?",
      "Apunta a una pared lateral en lugar de a las burbujas. La burbuja rebota con el mismo ángulo, lo que le permite llegar a huecos detrás de otras burbujas. La línea de puntos de GameLake muestra el rebote.",
    ],
    [
      "¿Las burbujas que caen dan más puntos?",
      "Sí. En GameLake una burbuja que cae da 20 puntos, el doble que una que explota, y tirar seis o más de un disparo suma un bonus de 10 por burbuja.",
    ],
    [
      "¿Cuándo baja el techo?",
      "Cada 10 disparos en Fácil, cada 7 en Medio y en el Diario, y cada 6 en Difícil. Los puntos bajo el lanzador muestran cuántos disparos quedan.",
    ],
    [
      "¿Se puede jugar a Bubble Shooter sin distinguir colores?",
      "Sí. Cada color tiene su propio símbolo, así que las personas daltónicas pueden juntar las burbujas por la forma.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
