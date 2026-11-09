import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "reglas-del-minigolf",
  game: "minigolf",
  title: "Reglas del minigolf: cómo se juega, el par y la puntuación",
  seoTitle: "Reglas del minigolf: cómo se juega y el par | GameLake",
  description:
    "Reglas del minigolf explicadas fácil: cómo golpear, qué es el par, cómo apuntar los golpes, el agua, el límite de golpes, birdies, bogeys y el hoyo en uno.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "En el minigolf hay que llevar la bola desde la salida hasta el hoyo con los menos golpes posibles. Cada hoyo tiene un **par**, el número de golpes que necesita un buen jugador (normalmente 2 o 3). Cuenta todos los golpes, suma **un golpe de penalización** si la bola cae al agua y, al final de todos los hoyos, **gana el total más bajo**.",
  sections: [
    {
      heading: "Las reglas básicas",
      blocks: [
        {
          type: "p",
          text: "El minigolf (también llamado golf miniatura) es golf solo con el putt. Cada hoyo es una pista corta con un borde alrededor, una salida en un extremo y el hoyo en el otro, y obstáculos entre medias: colinas, topes, puentes, arena, agua y el famoso molino.",
        },
        {
          type: "ol",
          items: [
            "Pon la bola en la salida (la alfombrilla de inicio) y golpéala hacia el hoyo.",
            "Juega la bola desde donde se pare. Cada golpe cuenta como un **golpe**, aunque sea un toquecito.",
            "Sigue golpeando hasta que la bola caiga en el hoyo. Hoyo terminado.",
            "Apunta tus golpes en ese hoyo y pasad todos al siguiente.",
            "Después del último hoyo (normalmente el 9 o el 18), suma los golpes. **Gana el total más bajo**.",
          ],
        },
        {
          type: "p",
          text: "Los campos de verdad añaden algunas normas propias, y cambian de un sitio a otro. Las más comunes: espera a que la bola se pare antes de volver a golpear, juega primero quien esté más lejos del hoyo, una bola pegada al borde se puede separar un palmo, y hay un **máximo de golpes por hoyo** (a menudo 6) para que un hoyo difícil no atasque a todo el mundo.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 3, shots: [{ angle: 90, power: 87 }] },
          alt: "El hoyo 3 del recorrido Lago de los Nenúfares visto desde arriba: dos greens redondos con bordes color crema, unidos por un puente estrecho de tablas sobre el agua azul, con una caja ? naranja en el puente. La salida está abajo y el hoyo con bandera roja arriba. Una línea de puntos lima va recta desde la bola en la salida, cruza el puente y entra en el hoyo.",
          caption:
            "Hoyo 3, Puente de tablas: salida abajo, hoyo arriba. Un golpe recto con la fuerza justa cruza el puente (y la caja ?) y es hoyo en uno.",
        },
      ],
    },
    {
      heading: "¿Qué significa el par en el minigolf?",
      blocks: [
        {
          type: "p",
          text: "El **par** es el número de golpes que se espera que necesite un buen jugador en un hoyo. En el minigolf suele ser 2 o 3, con algún par 4 en un hoyo largo o complicado. Si sumas el par de todos los hoyos, tienes el par del recorrido completo.",
        },
        {
          type: "p",
          text: "Tu resultado se suele dar respecto al par: «E» (even, «igualado») significa que lo igualaste, «+3» que hiciste tres golpes de más y «−2», dos de menos. Además, el golf tiene un nombre para cada resultado en un hoyo:",
        },
        {
          type: "table",
          head: ["Nombre", "Golpes en el hoyo", "Ejemplo en un par 3"],
          rows: [
            ["Hoyo en uno", "1", "1"],
            ["Eagle", "2 bajo par", "1"],
            ["Birdie", "1 bajo par", "2"],
            ["Par", "Justo el par", "3"],
            ["Bogey", "1 sobre par", "4"],
            ["Doble bogey", "2 sobre par", "5"],
          ],
          caption:
            "En un par 3, un hoyo en uno también es un eagle; casi todos lo llaman simplemente hoyo en uno.",
        },
        {
          type: "p",
          text: "En GameLake, cada par lo fijó un programa que juega el hoyo con la física real del juego: el par es el menor número de golpes usando tiros que siguen funcionando aunque la puntería o la fuerza fallen un poco, no un tiro milagroso de uno entre mil. Los 9 primeros hoyos del Lago de los Nenúfares son par 19, y los 18, par 42.",
        },
      ],
    },
    {
      heading: "Cómo se apunta el resultado",
      blocks: [
        {
          type: "p",
          text: "Usa una tarjeta con una fila por jugador y una columna por hoyo. Después de cada hoyo, apunta cuántos golpes te costó, contando las penalizaciones. Al final, suma cada fila. Ayuda escribir arriba el par de cada hoyo para que todos vean cómo van.",
        },
        {
          type: "table",
          head: ["Hoyo", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Total"],
          rows: [
            ["Par", "2", "2", "2", "3", "2", "2", "2", "2", "2", "19"],
            ["Ana", "2", "3", "1", "3", "2", "2", "2", "2", "3", "20"],
            ["Ben", "3", "2", "2", "4", "1", "3", "2", "2", "2", "21"],
          ],
          caption:
            "Una tarjeta rellena de los 9 primeros hoyos del Lago de los Nenúfares. Gana Ana con 20, uno sobre par, aunque Ben hizo hoyo en uno en el 5.",
        },
        {
          type: "p",
          text: "En el juego no hace falta lápiz: la barra de encima del campo muestra el hoyo, su par, tus golpes en él y tu total respecto al par. Al terminar la ronda ganas hasta tres estrellas: tres si acabas en el par o por debajo.",
        },
      ],
    },
    {
      heading: "Penalizaciones: el agua y el límite de golpes",
      blocks: [
        {
          type: "p",
          text: "Si la bola cae al agua, **sumas un golpe de penalización** y vuelves a jugar desde donde golpeaste (algunos campos te dejan soltarla cerca de donde cayó). Así que un chapuzón cuesta dos golpes en total: el golpe y la penalización.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 9,
            shots: [
              { angle: 87, power: 88 },
              { angle: 84, power: 80, tone: "bad" },
            ],
          },
          alt: "El hoyo 9 del Lago de los Nenúfares desde arriba: un green ancho con tres estanques redondos y una caja ? a la izquierda. Salen dos líneas de puntos de la salida. La lima pasa entre los estanques hasta el hoyo de arriba. La naranja sale un poco más a la derecha y termina en el estanque del medio, marcado con un anillo naranja.",
          caption:
            "Hoyo 9, Estanque. El golpe lima pasa entre los estanques y entra. Apuntado un pelín más a la derecha, el naranja cae al agua: es el golpe más uno de penalización, y se repite desde la salida.",
        },
        {
          type: "ul",
          items: [
            "**Agua:** +1 golpe, vuelves a jugar desde donde golpeaste.",
            "**Límite de golpes:** casi todos los campos ponen un máximo por hoyo, a menudo 6. En GameLake, Hops recoge la bola tras 8 golpes en Fácil, Medio y el Diario, y tras 6 en Difícil, y te apuntas ese número en el hoyo.",
            "**Obstáculos que se mueven:** si un aspa del molino o un tronco que se desliza te devuelve la bola, no hay penalización. Juegas desde donde se pare.",
          ],
        },
      ],
    },
    {
      heading: "Cómo funciona el hoyo en uno",
      blocks: [
        {
          type: "p",
          text: "Un hoyo en uno es meter la bola con el primer golpe. En el minigolf es mucho más habitual que en el golf de verdad, porque los hoyos son cortos y los bordes pueden guiar la bola. La velocidad importa tanto como la puntería: una bola que llega demasiado rápida puede tocar el borde del hoyo y pasar de largo.",
        },
        {
          type: "p",
          text: "Algunos campos dan premio por un hoyo en uno en el último hoyo. En GameLake es la jugada que más puntos da, y Hops lo celebra contigo.",
        },
      ],
    },
    {
      heading: "El minigolf de GameLake",
      blocks: [
        {
          type: "p",
          text: "El [Minigolf](/es/juegos/minigolf/) de GameLake es un recorrido en 3D llamado **Lago de los Nenúfares**: 18 hoyos seguidos sobre un lago, con greens, puentes de madera y muelles. Cuando metes la bola, el siguiente hoyo está justo ahí y la cámara se desliza hasta él. Cada hoyo nuevo empieza con una vista del hoyo entero y luego la cámara baja hasta tu bola. Las reglas son las mismas: gana quien use menos golpes, el agua cuesta un golpe y cada hoyo tiene su par.",
        },
        {
          type: "ul",
          items: [
            "**Golpear:** arrastra hacia atrás desde tu bola, como un tirachinas. Cuanto más arrastras, más fuerte es el golpe; suelta para golpear. En el ordenador, las flechas apuntan y eligen la fuerza, y Espacio golpea.",
            "**Cámara:** arrastra en cualquier otro sitio para girar la cámara y pellizca (o usa la rueda del ratón) para el zoom. 🔭 mira adelante hacia el siguiente hoyo y ⟲ devuelve la cámara a tu bola.",
            "**Fácil** son los 9 primeros hoyos (del 1 al 9), y al terminar puedes seguir con los hoyos 10–18. **Medio** son los 18 hoyos. **Difícil** son los 18, y la bola se recoge tras 6 golpes en vez de 8. En Fácil, unos puntos muestran además por dónde rodará la bola y los hoyos la atraen desde más lejos. En Fácil y Medio el color de la flecha indica la fuerza (verde suave, amarillo medio, rojo a tope); en Difícil es blanca, y los molinos y troncos van más rápido.",
            "**Diario:** seis hoyos seguidos del recorrido, los mismos para todos cada día, para comparar resultados.",
            "**Fiesta:** elige En línea y comparte el enlace para jugar el mismo hoyo con hasta 8 jugadores a la vez, con tiempo por hoyo (Hops ocupa los sitios libres), o Fiesta con Hops para jugar lo mismo sin conexión. Las bolas chocan entre sí y las cajas ? añaden sabotajes: Congelar, Ráfaga, Niebla y Cambio.",
            "**Enséñame:** Hops planea un golpe con la física real, dibuja la línea en el campo y te lo explica. Las rondas en las que Enséñame te ayudó cuentan como práctica.",
          ],
        },
        {
          type: "p",
          text: "Los hoyos presentan una idea cada vez: primero puentes y curvas, luego topes, colinas, arena, un molino, un tronco hueco, estanques, aceleradores que suben la bola por la cuesta, dos molinos desacompasados, tablas mojadas que resbalan y troncos que se deslizan. Algunos hoyos tienen una **caja ?**: pasa por ella para ganar un objeto (tu bolsa lleva tres). La **Bola fantasma** atraviesa topes, molinos y troncos durante un golpe, el **Hoyo imán** atrae la bola desde más lejos, la **Bola pegajosa** no hace caso a las cuestas y se para antes, y el **Mulligan** te deja repetir tu último golpe. Toca un objeto para activarlo en tu siguiente golpe.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 8, shots: [{ angle: 104, power: 85 }] },
          alt: "El hoyo 8 del Lago de los Nenúfares desde arriba: un green en forma de U con agua en el centro, la salida abajo en el brazo izquierdo y el hoyo abajo en el brazo derecho. Un carril corto a la izquierda acaba en la boca oscura de un tronco hueco. Una línea de puntos lima va de la salida al tronco, un arco de puntos muestra el paso por dentro, y sale por la salida del tronco del brazo derecho, rodando hasta un anillo lima justo encima del hoyo.",
          caption:
            "Hoyo 8, Túnel del tronco. En vez de dar toda la vuelta a la U, un golpe a toda fuerza al tronco hueco de la izquierda saca la bola al otro lado, a un toquecito del hoyo.",
        },
        {
          type: "p",
          text: "¿Listo para bajar tu resultado? Lee nuestros [trucos de minigolf](/es/guias/trucos-minigolf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuáles son las reglas básicas del minigolf?",
      "Lleva la bola desde la salida hasta el hoyo con los menos golpes posibles, jugándola siempre desde donde se pare. Cada golpe cuenta, el agua suma un golpe de penalización y, al final de todos los hoyos, gana el total más bajo.",
    ],
    [
      "¿Qué es el par en el minigolf?",
      "El par es el número de golpes que debería necesitar un buen jugador en un hoyo, normalmente 2 o 3 en el minigolf. Uno menos que el par es un birdie y uno más, un bogey. En el Lago de los Nenúfares de GameLake, los 9 primeros hoyos son par 19 y los 18, par 42.",
    ],
    [
      "¿Hay un máximo de golpes en el minigolf?",
      "Casi todos los campos lo ponen, a menudo 6 golpes por hoyo, para que los hoyos lentos no retrasen al grupo. En GameLake la bola se recoge tras 8 golpes en Fácil, Medio y el Diario, y tras 6 en Difícil.",
    ],
    [
      "¿Qué pasa si la bola cae al agua en el minigolf?",
      "Sumas un golpe de penalización y vuelves a jugar desde el sitio desde el que golpeaste, así que el chapuzón cuesta dos golpes en total.",
    ],
    [
      "¿Qué es un buen resultado en el minigolf?",
      "Terminar en el par del recorrido o cerca es una ronda muy buena. Para la mayoría de jugadores aficionados es normal acabar unos golpes por encima, y un solo hoyo en uno ya convierte cualquier ronda en una buena ronda. En GameLake, acabar en el par o por debajo da tres estrellas.",
    ],
    [
      "¿Cuántos hoyos tiene un campo de minigolf?",
      "La mayoría tienen 18 hoyos, y los más pequeños 9. El Lago de los Nenúfares de GameLake tiene 18: Fácil juega los 9 primeros, Medio y Difícil los 18, y el Diario son seis hoyos seguidos.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
