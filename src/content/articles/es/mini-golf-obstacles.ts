import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-obstacles",
  slug: "obstaculos-de-minigolf",
  game: "minigolf",
  title: "Obstáculos de minigolf: todos los tipos y cómo superarlos",
  seoTitle: "Obstáculos de minigolf y cómo superar cada uno | GameLake",
  description:
    "Todos los obstáculos de minigolf y cómo pasarlos: cuestas, topes, molinos, aspas, vagonetas, arena, grava, agua, precipicios, puentes y saltos.",
  published: "2026-11-14",
  updated: "2026-11-14",
  answer:
    "Los obstáculos de minigolf se agrupan en pocas familias: **cuestas y rampas** que aceleran o frenan la bola, **topes y paredes** que la hacen rebotar, **cosas que giran** como molinos y aspas, **cosas que se mueven** como troncos y vagonetas, **suelo lento** como arena y grava, y **peligros** como el agua y los precipicios, que cuestan un golpe. Cada uno tiene una respuesta sencilla: obsérvalo primero y luego elige la fuerza.",
  sections: [
    {
      heading: "1. Cuestas, colinas y rampas",
      blocks: [
        {
          type: "p",
          text: "La cuesta es el obstáculo más común y el más fácil de calcular mal. Cuesta arriba la bola pierde velocidad, cuesta abajo la gana, y nunca se queda quieta en una pendiente: un golpe que se para a mitad de subida vuelve rodando hasta abajo. Un cuenco que baja hacia el hoyo hace lo contrario y lo empuja todo hacia él.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 13, crop: [-2, 36], shots: [{ angle: 94, power: 88 }] },
          alt: "Hoyo 13 de Mesetas del Cañón, El cuenco, visto desde arriba: un campo verde y ancho con bordes de arenisca, flechas que muestran el suelo bajando hacia el centro, un pilar de roca redondo a la izquierda del centro y pequeños topes rojos alrededor del hoyo. Una línea de puntos verde lima sale de la salida abajo, pasa por un acelerador, va por la izquierda de la roca y se curva hasta el hoyo.",
          caption: "El cuenco de Mesetas del Cañón: el campo baja hacia el hoyo, así que basta con que la bola llegue a la hondonada.",
        },
        {
          type: "tip",
          text: "Golpea más fuerte de lo que parece cuesta arriba y más suave cuesta abajo. Si una rampa sube a un terreno más alto, asegúrate de que la bola llegue arriba: si se para en la rampa, vuelve a tus pies.",
        },
      ],
    },
    {
      heading: "2. Topes, postes y paredes",
      blocks: [
        {
          type: "p",
          text: "Las paredes y los bordes devuelven la bola con más o menos el mismo ángulo con el que llega, como un espejo, y por eso sirven para tiros de banda en las curvas. Los topes son distintos: lanzan la bola más rápido de lo que llegó, así que hasta un golpe suave cerca de uno puede salir disparado hacia el otro lado.",
        },
        {
          type: "ul",
          items: [
            "**Bordes:** apunta al punto que refleja la bola hacia el hoyo y añade un poco de fuerza por cada rebote.",
            "**Topes:** déjales espacio salvo que quieras el impulso, y nunca golpees fuerte directo contra uno.",
            "**Paredes que cruzan el campo:** busca el hueco y pasa por él; un zigzag de paredes suele ser dos o tres golpes fáciles, no uno difícil.",
          ],
        },
      ],
    },
    {
      heading: "3. Molinos y aspas",
      blocks: [
        {
          type: "p",
          text: "Los obstáculos que giran tapan el paso una parte del tiempo. Las aspas de un molino cierran su túnel de vez en cuando; los brazos de un aspa giratoria barren un círculo y golpean la bola, más fuerte en las puntas que cerca del centro.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, crop: [12, 44] },
          alt: "Hoyo 6 de Mesetas del Cañón, Rueda de carreta, visto desde arriba: una rueda de madera de cuatro radios gira en mitad del campo delante del hoyo, con una roca a cada lado y cuatro pequeños topes rojos.",
          caption: "Rueda de carreta: cuatro radios giran delante del hoyo. Mira una vuelta y golpea para que la bola llegue a la rueda justo después de que pase un radio.",
        },
        {
          type: "p",
          text: "Mira una vuelta entera del obstáculo antes de golpear. La bola tarda un momento en llegar, así que sale un poco antes de que se abra el hueco. Si hay un camino alrededor, como el césped libre junto a un aspa, suele ser la opción más segura.",
        },
      ],
    },
    {
      heading: "4. Obstáculos en movimiento",
      blocks: [
        {
          type: "p",
          text: "Los troncos que se deslizan, las vagonetas, las rodadoras y las rocas que ruedan cruzan el campo por un camino fijo y a un ritmo fijo. No cuestan golpes, pero si te tocan sacan la bola de su línea, a veces muy lejos.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 12, crop: [-2, 32], tick: 515, shots: [{ angle: 89, power: 86, tick: 0, tone: "bad" }] },
          alt: "Hoyo 12 de Mesetas del Cañón, Vagoneta minera, visto desde arriba: dos vagonetas sobre raíles cruzan el campo de lado a lado. Una línea de puntos naranja sube recta desde la salida y se encuentra con la vagoneta del fondo justo cuando cruza la línea.",
          caption: "Mal momento: la segunda vagoneta llega a la vez que la bola. Golpear un segundo antes o después la deja pasar.",
        },
        {
          type: "p",
          text: "El truco es el mismo que con un molino, pero de lado: fíjate en dónde estará el obstáculo cuando llegue tu bola, no en dónde está ahora. Si dos obstáculos cruzan a velocidades distintas, calcula el del fondo y deja pasar primero el cercano.",
        },
      ],
    },
    {
      heading: "5. Arena, grava y otros suelos lentos",
      blocks: [
        {
          type: "p",
          text: "La arena para la bola enseguida y la grava la frena mucho. Las dos pueden convertir un buen golpe en uno corto, así que rodéalas o golpea con fuerza suficiente para atravesarlas. Nunca intentes dejar la bola justo antes de un búnker: si se pasa un poco, se queda en la arena y el siguiente golpe necesita mucha fuerza.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, crop: [-2, 30], shots: [{ angle: 86, power: 100 }] },
          alt: "Hoyo 8 de Mesetas del Cañón, Río seco, visto desde arriba: dos franjas de grava marrón cruzan el campo verde en diagonal. Una línea de puntos verde lima sale de la salida, sube una pequeña rampa de salto de madera y vuela por encima de la primera franja de grava hasta caer en el césped de detrás.",
          caption: "Río seco: la rampa de salto junto a la salida lanza un golpe a toda fuerza limpio por encima del primer lecho de grava.",
        },
      ],
    },
    {
      heading: "6. Agua, caídas y precipicios",
      blocks: [
        {
          type: "p",
          text: "Los peligros son los únicos obstáculos que cuestan un golpe. En el [Minigolf](/es/juegos/minigolf/) de GameLake, una bola que cae a un estanque o a un precipicio vuelve a donde golpeaste, con un golpe más. Los precipicios de Mesetas del Cañón no tienen barandilla, así que una bola que se desvía simplemente cae.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 90, power: 100 }] },
              alt: "Hoyo 3 de Mesetas del Cañón, Puente de cuerda, visto desde arriba: un precipicio oscuro cruza el campo con un puente de tablas encima, un paso de césped en el extremo derecho y una rampa de salto antes. Una línea de puntos verde lima sube recta por el puente y se para en el césped del otro lado.",
              caption: "Recto por el centro del puente: seguro.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 84, power: 100, tone: "bad" }] },
              alt: "El mismo hoyo. Una línea de puntos naranja sale del mismo sitio un poco hacia la derecha, se sale por el lado del puente y termina en el precipicio, donde un círculo naranja marca la bola.",
              caption: "Unos grados desviada: la bola se sale de las tablas y cae.",
            },
          ],
        },
        {
          type: "tip",
          text: "En los puentes estrechos importa la puntería, no la fuerza. Alinea el golpe con las tablas antes de soltar y, si la línea es arriesgada, dos golpes seguros alrededor del peligro valen más que uno que acaba con penalización.",
        },
      ],
    },
    {
      heading: "7. Saltos",
      blocks: [
        {
          type: "p",
          text: "Una rampa de salto lanza por los aires una bola rápida por encima de caídas, paredes y suelo lento. Una bola lenta simplemente pasa por encima, así que el salto es una prueba de fuerza: demasiado suave y la bola cae corta, quizá en el mismo precipicio que querías saltar; demasiado fuerte y puede pasarse del sitio donde aterrizar.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 77, power: 92 }] },
              alt: "Hoyo 16 de Mesetas del Cañón, Dos puentes, visto desde arriba: dos precipicios oscuros cruzan el campo, cada uno con un puente de tablas, y cerca de la salida hay una rampa de salto con un acelerador delante. Una línea de puntos verde lima pasa por el acelerador, sube la rampa, vuela sobre el primer precipicio y sigue rodando por el segundo puente.",
              caption: "Firme por el acelerador y rampa arriba: la bola salva el primer precipicio y sigue por el segundo puente.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 73, power: 60, tone: "bad" }] },
              alt: "El mismo hoyo. Una línea de puntos naranja coge la rampa demasiado lenta y termina en el primer precipicio, marcada con un círculo naranja.",
              caption: "Demasiado suave: la bola despega, pero cae en el precipicio.",
            },
          ],
        },
        {
          type: "p",
          text: "Los aceleradores delante de un salto están para ayudar: pasa recto por ellos hacia la rampa. Si no estás seguro de tener fuerza, el puente siempre está ahí.",
        },
      ],
    },
    {
      heading: "Pruébalos todos en Mesetas del Cañón",
      blocks: [
        {
          type: "p",
          text: "Todos los obstáculos de esta guía están en el [Minigolf](/es/juegos/minigolf/) de GameLake, gratis en tu navegador. Elige **Mesetas del Cañón** debajo del juego para jugar 18 hoyos grandes sobre mesetas de roca roja con saltos, precipicios, puentes de cuerda, vagonetas y rocas, o el Lago de los Nenúfares para molinos, troncos huecos y estanques. Pulsa **Enséñame** y Hops planea un golpe con la física real y lo dibuja en el campo.",
        },
        {
          type: "p",
          text: "¿Eres nuevo? Empieza por las [reglas del minigolf](/es/guias/reglas-del-minigolf/) y luego mejora con nuestros [trucos de minigolf](/es/guias/trucos-minigolf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se llaman los obstáculos del minigolf?",
      "Los más comunes son cuestas o colinas, rampas, topes, paredes, molinos, aspas giratorias, túneles, puentes, obstáculos móviles como troncos que se deslizan, búnkeres de arena y obstáculos de agua. Los recorridos más grandes añaden saltos y precipicios.",
    ],
    [
      "¿Cuál es el obstáculo más difícil del minigolf?",
      "Normalmente un peligro que cuesta un golpe, como el agua o una caída sin barandilla, en una línea estrecha. Los obstáculos de ritmo como los molinos parecen difíciles al principio, pero se vuelven fáciles cuando miras una vuelta antes de golpear.",
    ],
    [
      "¿Cómo se pasa un molino o un aspa en el minigolf?",
      "Mira una vuelta y golpea para que la bola llegue justo cuando se abre el hueco o justo después de que pase un brazo. La bola tarda un momento en llegar, así que sale un poco antes.",
    ],
    [
      "¿Qué pasa si la bola se sale del campo?",
      "En casi todos los minigolfs, una bola en el agua o fuera del campo cuesta un golpe y vuelves a jugar desde donde golpeaste. En Mesetas del Cañón de GameLake pasa lo mismo cuando la bola cae a un precipicio.",
    ],
    [
      "¿Cómo se usa una rampa de salto en el minigolf?",
      "Golpea firme y recto rampa arriba: solo una bola rápida despega. Aprovecha el acelerador que tenga delante y, si no llegas a la fuerza necesaria, ve por el puente o por el camino largo.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
