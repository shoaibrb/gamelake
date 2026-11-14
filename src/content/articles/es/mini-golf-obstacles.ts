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
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, shots: [{ angle: 86, power: 88 }] },
          alt: "Hoyo 8 de Mesetas del Cañón, Cañón pinball, visto desde arriba: una rampa inclinada abajo sube a una mesa elevada donde cinco topes rojos esperan delante del hoyo. Una línea de puntos verde lima sale de la salida, sube por la rampa hasta la mesa y se para junto al hoyo.",
          caption: "Cañón pinball en Mesetas del Cañón: golpea con firmeza rampa arriba. Una bola que se para en la cuesta vuelve rodando hasta la salida.",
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
          diagram: { kind: "lakegolf", course: "neon", hole: 3 },
          alt: "Hoyo 3 de Ciudad Neón visto desde arriba: una calle verde y larga con una barra giratoria roja en medio y tres topes entre ella y el hoyo.",
          caption: "Ciudad Neón: la barra barre la calle. Mírala girar una vez y golpea para que la bola llegue justo después de que pase.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, shots: [{ angle: 259.9, power: 92.5, tone: "bad" }] },
          alt: "Hoyo 4 de Mesetas del Cañón, Cruce de vagonetas, visto desde arriba: una vagoneta va y viene por una vía que cruza el nivel bajo, con una plataforma elevada y dos rampas al lado. Una línea de puntos naranja sale de la salida, cruza la vía y la vagoneta la saca de su línea.",
          caption: "Mal momento: la vagoneta llega a la vez que la bola. Un segundo antes o después pasa, o la plataforma te lleva por encima de la vía.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 2 },
          alt: "Hoyo 2 de Mesetas del Cañón, Curvas cerradas, visto desde arriba: tres niveles largos que bajan en escalera, unidos por rampas en extremos alternos, con una franja de grava marrón en el nivel de abajo camino del hoyo.",
          caption: "Curvas cerradas: la grava del nivel de abajo está justo en la línea al hoyo. Rodéala o golpea con fuerza para cruzarla recta.",
        },
      ],
    },
    {
      heading: "6. Agua, caídas y precipicios",
      blocks: [
        {
          type: "p",
          text: "Los peligros son los únicos obstáculos que cuestan un golpe. En el [Minigolf](/es/juegos/minigolf/) de GameLake, una bola que cae a un estanque o a un precipicio vuelve a donde golpeaste, con un golpe más. Los precipicios de Mesetas del Cañón no tienen barandilla, así que una bola que se desvía simplemente cae. Caer a un nivel más bajo es distinto: no hay penalización y sigues jugando desde donde cae la bola, que puede ser un atajo o un camino largo.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 1, power: 100 }] },
              alt: "Hoyo 3 de Mesetas del Cañón, Arcos gemelos, visto desde arriba: un precipicio oscuro en medio del campo con un puente de tablas encima. Una línea de puntos verde lima va recta desde la salida por el puente y se para en el césped del otro lado.",
              caption: "Recto por el centro del puente: seguro.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 5, power: 100, tone: "bad" }] },
              alt: "El mismo hoyo. Una línea de puntos naranja sale unos grados desviada, no acierta con las tablas y acaba en el precipicio, donde un aro naranja marca la bola.",
              caption: "Unos grados desviado: la bola no acierta con las tablas y cae.",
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
          text: "Una rampa de salto lanza por los aires una bola rápida por encima de huecos, paredes y suelo lento. Una bola lenta simplemente pasa por encima, así que el salto es una prueba de fuerza: demasiado suave y la bola cae corta, quizá en un nivel más bajo lejos del hoyo; demasiado fuerte y puede pasarse del sitio donde aterrizar.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 177.75, power: 99 }] },
              alt: "Hoyo 6 de Mesetas del Cañón, Salto de meseta, visto desde arriba: dos mesetas con un fondo de cañón de grava entre ellas, y un acelerador y una rampa de salto en el borde de la meseta de salida. Una línea verde lima pasa por el acelerador y la rampa, cruza el hueco a trazos largos y aterriza en la meseta de enfrente.",
              caption: "Con toda la fuerza por el acelerador y rampa arriba: la bola cruza el hueco y aterriza en la meseta de enfrente.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 177.75, power: 72, tone: "bad" }] },
              alt: "El mismo hoyo. Una línea naranja coge la rampa demasiado despacio, se queda corta y acaba abajo, en el fondo de grava del cañón, marcada con un aro naranja.",
              caption: "Demasiado suave: la bola cae al fondo del cañón y tiene que volver a subir por la rampa.",
            },
          ],
        },
        {
          type: "p",
          text: "Los aceleradores delante de un salto están para ayudar: pasa recto por ellos hacia la rampa. Si no estás seguro de tener fuerza, siempre puedes bajar y volver a subir por el camino largo.",
        },
      ],
    },
    {
      heading: "Pruébalos todos en Mesetas del Cañón",
      blocks: [
        {
          type: "p",
          text: "Todos los obstáculos de esta guía están en el [Minigolf](/es/juegos/minigolf/) de GameLake, gratis en tu navegador. Elige **Mesetas del Cañón** para jugar 9 hoyos de ingenio sobre mesetas de roca roja a varias alturas, con rampas, caídas, saltos, precipicios, vagonetas y topes; Ciudad Neón para las barras giratorias, o el Lago de los Nenúfares para molinos, troncos huecos y estanques. Pulsa **Enséñame** y Hops planea un golpe con la física real y lo dibuja en el campo.",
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
      "En casi todos los minigolfs, una bola en el agua o fuera del campo cuesta un golpe y vuelves a jugar desde donde golpeaste. En Mesetas del Cañón de GameLake pasa lo mismo en un precipicio, pero caer por un borde a un nivel más bajo no cuesta nada: sigues jugando desde donde cae la bola.",
    ],
    [
      "¿Cómo se usa una rampa de salto en el minigolf?",
      "Golpea firme y recto rampa arriba: solo una bola rápida despega. Aprovecha el acelerador que tenga delante y, si no llegas a la fuerza necesaria, ve por el puente o por el camino largo.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
