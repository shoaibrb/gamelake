import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "trucos-minigolf",
  game: "minigolf",
  title: "Trucos de minigolf: cómo mejorar y ganar",
  seoTitle: "Trucos de minigolf: cómo mejorar y ganar | GameLake",
  description:
    "Trucos de minigolf para bajar tu resultado: controla la fuerza, rebota en los bordes, lee las cuestas, calcula molinos y troncos y usa bien los objetos.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "Para mejorar en el minigolf, controla antes que nada la **fuerza**: una bola que llega despacio entra, una rápida toca el borde del hoyo y pasa de largo. Usa los **bordes** para rebotar la bola (sale casi con el mismo ángulo con el que llega), lee las **cuestas** antes de golpear, calcula el **momento** de los molinos y los troncos que se deslizan y juega **seguro** lejos del agua. Dos golpes siempre son mejor que un chapuzón.",
  sections: [
    {
      heading: "1. Primero la fuerza, después la puntería",
      blocks: [
        {
          type: "p",
          text: "La mayoría de golpes se pierden por la fuerza, no por la dirección. El hoyo solo atrapa una bola que va despacio, y cuanto más despacio va, más hoyo puede aprovechar: un golpe suave un poco desviado aún puede entrar, mientras que uno rápido y bien centrado puede tocar el borde y seguir de largo.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 82 }] },
              alt: "El hoyo 1 del Lago de los Nenúfares desde arriba: una pista verde recta con bordes crema sobre el agua azul, la salida abajo y el hoyo con bandera roja cerca de arriba. Una línea de puntos lima sube recta desde la salida hasta el hoyo.",
              caption: "Llegando despacio: la bola entra.",
            },
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 92, tone: "bad" }] },
              alt: "El mismo hoyo. Una línea de puntos naranja sube recta por encima del hoyo y se para más allá, cerca del borde de arriba, donde un anillo naranja marca la bola.",
              caption: "Un poco más fuerte por la misma línea: toca el borde del hoyo y pasa de largo.",
            },
          ],
        },
        {
          type: "p",
          text: "Intenta que, si falla, la bola acabe unas pocas bolas más allá del hoyo. Así hasta el fallo te deja un toquecito fácil. Es lo que se llama **dejarla cerca**, y así evitan los buenos jugadores los tres golpes. En Fácil la guía de puntos larga muestra por dónde rodará la bola; en Medio es corta y en Difícil lo calculas tú, así que practica pronto el tacto del arrastre.",
        },
      ],
    },
    {
      heading: "2. Rebota en los bordes",
      blocks: [
        {
          type: "p",
          text: "Cuando el hoyo está tras una curva o detrás de algo, no intentes colarte por el hueco. Usa el borde como un espejo: la bola sale casi con el mismo ángulo con el que entra. Elige el punto del borde que manda la bola hacia el hoyo, apunta ahí y deja que el borde la gire.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 15, shots: [{ angle: 74, power: 64 }] },
          alt: "El hoyo 15 del Lago de los Nenúfares desde arriba: una pista estrecha que sale de la salida y se abre en un green ancho y redondo, con galones que muestran cuestas que bajan hasta una hondonada donde está el hoyo, y una mancha de arena a la derecha. Una línea de puntos lima sale hacia la derecha, roza el borde derecho justo antes de que la pista se ensanche y se curva de vuelta hasta el hoyo.",
          caption:
            "Hoyo 15, El valle: apunta por el lado derecho. La bola roza el borde derecho justo antes de que la pista se abra, y la bajada hacia la hondonada la lleva al hoyo.",
        },
        {
          type: "tip",
          text: "Cada rebote le quita algo de velocidad a la bola, así que un rebote necesita algo más de fuerza que un golpe recto de la misma distancia. Los topes son distintos: lanzan la bola con velocidad extra, así que golpea cerca de ellos solo si quieres usarlos.",
        },
      ],
    },
    {
      heading: "3. Lee la cuesta antes de golpear",
      blocks: [
        {
          type: "p",
          text: "Las colinas tiran de la bola cuesta abajo todo el tiempo que está en ellas, y en el Lago de los Nenúfares una bola nunca se queda quieta en una cuesta: si se para a media subida, vuelve rodando. Cuesta arriba hace falta más fuerza de la que crees y cuesta abajo mucha menos. Una colina le quita velocidad al subir y se la devuelve al bajar, así que calcula la fuerza para todo el recorrido, no solo para la primera subida.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 5,
            shots: [
              { angle: 90, power: 82 },
              { angle: 90, power: 60, tone: "bad" },
            ],
          },
          alt: "El hoyo 5 del Lago de los Nenúfares desde arriba: una pista recta con una loma en el medio, marcada con galones que apuntan cuesta arriba a ambos lados. Una línea de puntos lima va desde la salida, pasa la loma y entra en el hoyo de arriba. Una línea de puntos naranja por la misma línea acaba con un anillo al pie de la loma, justo antes de la primera cuesta.",
          caption:
            "Hoyo 5, Colinita. El golpe lima lleva velocidad de sobra para pasar la loma y entrar. El naranja es demasiado flojo: sube, se para y vuelve rodando hasta abajo.",
        },
        {
          type: "p",
          text: "Los aceleradores (las placas naranjas con flechas) empujan la bola hacia donde apuntan las flechas, y en el hoyo 10 la suben hasta un green elevado. Las tablas mojadas del hoyo 14, Muelle resbaladizo, casi no frenan la bola: golpea mucho más suave de lo que parece. Y la arena para la bola enseguida, así que busca una línea que la rodee.",
        },
      ],
    },
    {
      heading: "4. Calcula el momento de los molinos y los troncos",
      blocks: [
        {
          type: "p",
          text: "Las aspas del molino bajan sobre el hueco y devuelven la bola si están en medio cuando llega. No golpees en cuanto estés listo: mira cómo giran una vez y golpea para que la bola llegue al hueco cuando las aspas estén arriba. Recuerda que la bola tarda un poco en llegar, así que golpeas antes de que se abra el hueco, no cuando se abre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 126, shots: [{ angle: 90, power: 92, tick: 0 }] },
              alt: "El hoyo 7 del Lago de los Nenúfares desde arriba: una pista recta con el cuerpo rojo de un molino cruzado en el medio y un hueco abierto en el centro. Una línea de puntos lima va recta desde la salida, pasa por el hueco y entra en el hoyo.",
              caption: "En el momento justo: las aspas están arriba cuando la bola llega al hueco, y sigue hasta el hoyo.",
            },
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 277, shots: [{ angle: 90, power: 92, tick: 150, tone: "bad" }] },
              alt: "El mismo molino, ahora con un aspa blanca tapando el hueco. Una línea de puntos naranja sube desde la salida hasta el aspa y vuelve bajando por la pista, acabando en un anillo naranja a un tercio de la subida.",
              caption: "El mismo golpe, un poco más de un segundo después: un aspa está abajo cuando llega y la devuelve.",
            },
          ],
        },
        {
          type: "p",
          text: "El hoyo 13, Molinos gemelos, tiene dos molinos que giran desacompasados: pasa el primero limpio y luego calcula el segundo desde donde se pare la bola. En el hoyo 16, Troncos rodantes, dos troncos cruzan la pista: mira uno ir y volver, y golpea para que la bola pase justo después de que el tronco se haya apartado. Que te devuelvan la bola no tiene penalización, solo cuenta el golpe.",
        },
      ],
    },
    {
      heading: "5. Juega seguro cerca del agua",
      blocks: [
        {
          type: "p",
          text: "Un estanque te cuesta el golpe y uno de penalización, y vuelves a jugar desde el mismo sitio. Cuando la línea al hoyo pasa cerca de un estanque, suele ser mejor jugar al lado seguro del green y hacer dos que jugártela a uno. En los puentes estrechos lo que cuenta es la puntería, así que tómate un momento para alinear bien el arrastre antes de soltar.",
        },
      ],
    },
    {
      heading: "6. Usa tus objetos en el momento justo",
      blocks: [
        {
          type: "p",
          text: "Pasa por una caja ? para ganar un objeto. Tu bolsa lleva tres, así que úsalos en vez de guardarlos para siempre. Toca un objeto para activarlo en tu siguiente golpe.",
        },
        {
          type: "ul",
          items: [
            "**Bola fantasma:** atraviesa topes, molinos y troncos durante un golpe. Guárdala para Molinos gemelos, Troncos rodantes o el molino del último hoyo, donde te ahorra calcular el momento.",
            "**Hoyo imán:** el hoyo atrae la bola desde más lejos. Ideal en golpes largos que si no solo podrías dejar cerca.",
            "**Bola pegajosa:** las cuestas no la mueven y se para antes. Úsala en El valle o El camino largo, donde una bola que se pasa vuelve cuesta abajo.",
            "**Mulligan:** repite tu último golpe. Guárdalo para el golpe que cayó al agua o se fue muy lejos.",
          ],
        },
      ],
    },
    {
      heading: "7. Mira antes de golpear",
      blocks: [
        {
          type: "p",
          text: "Cada hoyo empieza con una vista del hoyo entero: aprovecha esos segundos para ver los estanques, las cuestas y la mejor línea. Luego arrastra en cualquier sitio lejos de tu bola para girar la cámara, y pellizca o usa la rueda para acercarte a un hueco estrecho. Pulsa 🔭 para mirar adelante y ⟲ para volver a tu bola. Ver una curva de lado a menudo te descubre un rebote que no verías desde detrás de la bola.",
        },
      ],
    },
    {
      heading: "8. Cómo preparar un hoyo en uno",
      blocks: [
        {
          type: "ul",
          items: [
            "**Elige tus hoyos.** Los hoyos en uno son realistas en hoyos cortos y rectos como Primer golpe, Puente de tablas y Colinita. En hoyos con estanques o molinos, juega al par.",
            "**Primero la línea,** luego la fuerza. Imagina la bola parándose un poco más allá del hoyo.",
            "**Usa los bordes.** Un solo rebote en el borde puede convertir un dos en un uno, como en El valle.",
            "**Repite lo que funcionó.** El Lago de los Nenúfares es igual cada vez que lo juegas, así que recuerda el golpe que entró la última vez.",
          ],
        },
      ],
    },
    {
      heading: "9. Practica con Enséñame",
      blocks: [
        {
          type: "p",
          text: "En el [Minigolf](/es/juegos/minigolf/) de GameLake, pulsa **Enséñame** y Hops, la tortuga, planea un golpe con la física real del juego, dibuja la línea en el campo y te dice por qué funciona: por ejemplo, que la colina le quita velocidad al subir y se la devuelve al bajar, o cuándo golpear para que la bola llegue al molino con el hueco abierto. Toca **Usar el golpe de Hops** para jugarlo y mira qué pasa; luego prueba el siguiente tú solo. Una ronda en la que Enséñame te ayudó cuenta como práctica, así que no entra en tu récord.",
        },
        {
          type: "p",
          text: "Empieza en Fácil, donde una guía de puntos larga muestra por dónde rodará cada golpe, sube luego a Medio y Difícil, y prueba el Diario para comparar tu resultado con el de todos los demás. ¿Eres nuevo? Empieza por las [reglas del minigolf](/es/guias/reglas-del-minigolf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es el secreto del minigolf?",
      "Controlar la fuerza. Una bola que va despacio entra aunque vaya un poco desviada, mientras que una rápida toca el borde del hoyo y pasa de largo. Intenta acabar justo pasado el hoyo y usa los bordes para rebotar.",
    ],
    [
      "¿Cómo se hace un golpe de rebote en el minigolf?",
      "Trata el borde como un espejo: la bola sale casi con el mismo ángulo con el que llega. Apunta al punto del borde que manda la bola hacia el hoyo y añade un poco de fuerza por cada rebote.",
    ],
    [
      "¿Cómo se hace un hoyo en uno en el minigolf?",
      "Elige hoyos cortos con la línea despejada o un rebote fácil, busca primero la línea y golpea solo lo justo para que la bola se pare un poco más allá del hoyo.",
    ],
    [
      "¿Cómo se pasa el molino?",
      "Mira cómo giran las aspas una vez y golpea para que la bola llegue al hueco cuando estén arriba. La bola tarda un poco en llegar, así que golpea algo antes de que se abra el hueco. En GameLake un aspa solo devuelve la bola, sin penalización, y una Bola fantasma pasa de largo sin más.",
    ],
    [
      "¿Hay que golpear fuerte en el minigolf?",
      "Normalmente no. Los golpes fuertes sirven cuesta arriba, para salir de la arena o en rebotes largos, pero una bola demasiado rápida pasa de largo el hoyo y puede acabar en el agua.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
