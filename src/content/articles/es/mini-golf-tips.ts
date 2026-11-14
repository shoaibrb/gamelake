import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "trucos-minigolf",
  game: "minigolf",
  title: "Trucos de minigolf: cómo mejorar y ganar",
  seoTitle: "Trucos de minigolf: cómo mejorar y ganar | GameLake",
  description:
    "Trucos de minigolf para bajar tu marca: controla la velocidad, rebota en las bandas, lee las pendientes, calcula molinos y obstáculos móviles, usa bien los objetos y juega seguro cerca de los baches.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "Para mejorar en minigolf, controla la **velocidad** antes que nada: una bola que llega suave entra, una rápida toca el borde y se pasa. Usa las **bandas** para rebotar (la bola sale de la banda con más o menos el mismo ángulo con el que llega), lee las **pendientes** antes de golpear, **calcula** el paso de molinos y obstáculos móviles y juega **seguro** lejos de baches y bordes abiertos. Dos golpes son mejor que una penalización.",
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
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
              alt: "Hoyo 2 del Parque de los Setos, Puerta del molino, visto desde arriba: un césped a rayas con un seto en el centro y una puerta de molino en él, el tee abajo y el hoyo con la bandera roja arriba. Una línea de puntos lima va del tee, recta por la puerta, hasta el hoyo.",
              caption: "Llegando despacio: la bola entra.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 90, power: 95, tone: "bad" }] },
              alt: "El mismo hoyo. Una línea de puntos naranja sube recta por la puerta, pasa por encima del hoyo y se para justo detrás, donde un círculo naranja marca la bola.",
              caption: "Un poco más fuerte por la misma línea: toca el borde del hoyo y pasa de largo.",
            },
          ],
        },
        {
          type: "p",
          text: "Intenta que, si falla, la bola acabe unas pocas bolas más allá del hoyo. Así hasta el fallo te deja un toquecito fácil. Es lo que se llama **dejarla cerca**, y así evitan los buenos jugadores los tres golpes. La flecha solo muestra la dirección y la fuerza (verde, amarillo, rojo), no dónde se para la bola, así que practica pronto el tacto del arrastre.",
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
          diagram: { kind: "lakegolf", course: "garden", hole: 4, shots: [{ angle: 7.375, power: 64.9 }] },
          alt: "Hoyo 4 del Parque de los Setos, Calle del cortacésped, visto desde arriba: un césped cruzado por dos setos, cada uno con un hueco en el centro, y cortacéspedes que suben y bajan. Una línea de puntos lima sale del tee a la izquierda, rebota en zigzag en los bordes de abajo y de arriba del césped, esquiva los cortacéspedes y acaba en el hoyo a la derecha.",
          caption:
            "Hoyo 4, Calle del cortacésped: en vez de cruzar entre los cortacéspedes de frente, este golpe rebota en zigzag en los bordes del césped y entra en el hoyo.",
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
          text: "Las colinas tiran de la bola cuesta abajo todo el tiempo que está en ellas, y una bola nunca se queda quieta en una pendiente: si se para a media subida, vuelve a bajar. Subir pide más fuerza de la que crees y bajar mucha menos. Una colina quita velocidad al subir y la devuelve al bajar, así que calcula la fuerza para todo el recorrido, no solo para la primera subida. Pico Helado está lleno de colinas.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 5, shots: [{ angle: 5, power: 100 }, { angle: 5, power: 90, tone: "bad" }] },
          alt: "Hoyo 5 de Pico Helado, Colina del iglú, visto desde arriba: un campo nevado bajo con topes, una larga pendiente hasta una meseta con un anillo de iglú alrededor del hoyo, con la puerta hacia el tee, y una bola de nieve que cruza la meseta. Una línea de puntos lima sube la pendiente y se para en la meseta delante del iglú. Una naranja en la misma línea se queda sin fuerza en la pendiente y vuelve a bajar, acabando en un círculo naranja.",
          caption:
            "Hoyo 5, Colina del iglú. El golpe lima lleva velocidad suficiente para subir. El naranja es un poco flojo: sube, se para y vuelve a bajar.",
        },
        {
          type: "p",
          text: "Los aceleradores (las placas naranjas con flechas) empujan la bola hacia donde apuntan. El hielo de Pico Helado apenas frena la bola, así que golpea mucho más suave de lo que parece. La arena, los parterres, la nieve acumulada y el moco morado de Ciudad Neón paran la bola enseguida, así que busca una línea que los rodee.",
        },
      ],
    },
    {
      heading: "4. Calcula el momento de molinos, aspas y obstáculos móviles",
      blocks: [
        {
          type: "p",
          text: "Las aspas del molino bajan sobre el hueco y devuelven la bola si están en medio cuando llega. No golpees en cuanto estés listo: mira cómo giran una vez y golpea para que la bola llegue al hueco cuando las aspas estén arriba. Recuerda que la bola tarda un poco en llegar, así que golpeas antes de que se abra el hueco, no cuando se abre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 90, shots: [{ angle: 89, power: 78, tick: 0 }] },
              alt: "Hoyo 2 del Parque de los Setos visto desde arriba: un seto en el centro con una puerta de molino abierta. Una línea de puntos lima va del tee, recta por la puerta, hasta el hoyo.",
              caption: "En el momento justo: las aspas están arriba cuando la bola llega al hueco, y sigue hasta el hoyo.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 293, shots: [{ angle: 89, power: 78, tick: 200, tone: "bad" }] },
              alt: "La misma puerta de molino, ahora cerrada. Una línea de puntos naranja sube del tee hasta la puerta y vuelve a bajar por el césped, acabando en un círculo naranja un poco por encima del tee.",
              caption: "El mismo golpe un momento después: las aspas están abajo cuando llega y la devuelven.",
            },
          ],
        },
        {
          type: "p",
          text: "Las aspas giran a velocidad constante, y los cortacéspedes, vagonetas, barras láser, bolas de nieve y muñecos de nieve van y vienen por un recorrido fijo: mira cómo pasa uno de ida y vuelta y golpea para que la bola cruce justo después de que se haya ido. Un golpe de rebote no tiene penalización, solo cuenta el tiro.",
        },
      ],
    },
    {
      heading: "5. Juega seguro cerca de baches y bordes",
      blocks: [
        {
          type: "p",
          text: "Un bache te cuesta el golpe y uno de penalización, y vuelves a jugar desde el mismo sitio; lo mismo si la bola sale volando del recorrido. Cuando la línea al hoyo pasa cerca de un bache o de un borde abierto, suele ser mejor golpear hacia el lado seguro y hacer dos que arriesgarse a uno. Los puentes estrechos son cuestión de puntería, así que alinea bien el tiro antes de soltar. Los huecos en el bordillo de un escalón son otra cosa: bajar por uno al nivel de abajo no cuesta nada y suele ser el atajo.",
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
            "**Bola fantasma:** atraviesa topes, molinos y obstáculos móviles durante un golpe. Guárdala para Puerta del molino, Calle del cortacésped o un hoyo lleno de bolas de nieve, donde te olvidas del momento justo.",
            "**Hoyo imán:** el hoyo atrae la bola desde más lejos. Ideal en golpes largos que si no solo podrías dejar cerca.",
            "**Bola pegajosa:** se para antes. Úsala en el hielo de Pico Helado o en un golpe cuesta abajo, donde una bola que corre demasiado se pasa o se escapa.",
            "**Mulligan:** repite tu último golpe. Guárdalo para el golpe que cayó en un bache o se pasó mucho.",
          ],
        },
      ],
    },
    {
      heading: "7. Mira antes de golpear",
      blocks: [
        {
          type: "p",
          text: "Cada hoyo empieza con una vista completa: aprovecha esos segundos para ver los baches, los huecos en los bordillos, las pendientes y la mejor línea. Luego arrastra lejos de tu bola para girar la cámara y pellizca o usa la rueda para acercarte a un hueco estrecho. Pulsa 🔭 para mirar más adelante en el recorrido y ⟲ para volver a tu bola. Ver una curva de lado suele mostrar un rebote que no verías desde detrás de la bola.",
        },
      ],
    },
    {
      heading: "8. Cómo preparar un hoyo en uno",
      blocks: [
        {
          type: "ul",
          items: [
            "**Elige tus hoyos.** Los hoyos en uno son realistas en hoyos con una línea clara, como Puerta del molino con la puerta abierta o Salto de meseta por la rampa. En hoyos llenos de obstáculos móviles, juega a por el par.",
            "**Primero la línea,** luego la fuerza. Imagina la bola parándose un poco más allá del hoyo.",
            "**Usa las bandas.** Un rebote en una banda o un seto puede convertir un dos en un uno, como en Calle del cortacésped.",
            "**Repite lo que funcionó.** Cada recorrido es igual cada vez que lo juegas, así que recuerda el golpe que entró la última vez (y cuándo lo diste).",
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
          text: "Empieza en Fácil, luego sube a Medio y Difícil, prueba los cuatro recorridos y juega el Diario para comparar tu marca con la de todos. ¿Eres nuevo? Empieza por las [reglas del minigolf](/es/guias/reglas-del-minigolf/).",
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
      "Normalmente no. Los golpes firmes sirven cuesta arriba, para salir de la arena o para rebotes largos, pero una bola demasiado rápida se pasa del hoyo y puede caer en un bache o salir volando por un borde.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
