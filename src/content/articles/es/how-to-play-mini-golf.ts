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
  updated: "2026-11-15",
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
          diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
          alt: "Hoyo 2 del Parque de los Setos, Puerta del molino, visto desde arriba: un césped a rayas partido por un seto con una puerta de molino roja en el centro, parterres rosas a ambos lados del hoyo y algunos topes. El tee está abajo y el hoyo con la bandera roja arriba. Una línea de puntos lima va recta desde la bola en el tee, por la puerta, hasta el hoyo.",
          caption:
            "Hoyo 2, Puerta del molino: tee abajo, hoyo arriba. Un golpe recto con la fuerza justa pasa por la puerta mientras está abierta: hoyo en uno.",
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
          text: "En GameLake cada par lo fijó un comprobador que juega el hoyo con la física real del juego: el par es el menor número de golpes con tiros que siguen funcionando aunque la puntería o la fuerza fallen un poco, no un tiro de uno entre mil. Los 9 hoyos del Parque de los Setos son par 29.",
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
          rows: [["Par", "3", "2", "4", "3", "3", "3", "4", "3", "4", "29"], ["Ana", "3", "2", "4", "3", "3", "2", "4", "3", "5", "29"], ["Ben", "4", "1", "4", "3", "4", "3", "5", "3", "4", "31"]],
          caption:
            "Una tarjeta rellena del Parque de los Setos. Ana gana con 29, justo el par, aunque Ben hizo hoyo en uno en el hoyo 2.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 0, power: 95 }, { angle: 3, power: 90, tone: "bad" }] },
          alt: "Hoyo 3 de Mesetas del Cañón, Arcos gemelos, visto desde arriba: un green ancho con un gran bache oscuro en el centro, un puente de tablones encima, baches pequeños en las esquinas y unas aspas delante del hoyo a la derecha. Dos líneas de puntos salen del tee a la izquierda. La lima recorre el puente y se para al otro lado. La naranja sale un poco más arriba, se sale del borde del puente y acaba en el bache, marcada con un círculo naranja.",
          caption:
            "Hoyo 3, Arcos gemelos. El golpe lima se queda en el puente. Desviado unos grados, el naranja cae al bache, que funciona como el agua: el golpe más uno de penalización, y se repite desde donde golpeaste.",
        },
        {
          type: "ul",
          items: [
            "**Agua:** +1 golpe, vuelves a jugar desde donde golpeaste.",
            "**Límite de golpes:** casi todos los campos ponen un máximo por hoyo, a menudo 6. En GameLake, Hops recoge la bola tras 8 golpes en Fácil, Medio y el Diario, y tras 6 en Difícil, y te apuntas ese número en el hoyo.",
            "**Obstáculos móviles:** si un molino, unas aspas, un cortacésped o una bola de nieve aparta tu bola, no hay penalización. Juegas desde donde se pare.",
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
          text: "El [Minigolf](/es/juegos/minigolf/) de GameLake es en 3D y tiene cuatro recorridos de 9 hoyos: el **Parque de los Setos** (jardines y laberintos de setos), **Ciudad Neón** (laberintos sobre una ciudad de noche), **Mesetas del Cañón** (hoyos de ingenio de roca roja que bajan por escalones) y **Pico Helado** (colinas nevadas). Elige uno en el mapa de campos que se abre antes de cada partida (el botón Menú lo vuelve a abrir). Cuando metes la bola, la cámara pasa al siguiente hoyo; cada hoyo empieza con una vista completa y luego la cámara baja hasta tu bola. Las reglas son las mismas: gana quien menos golpes da, los baches y las caídas cuestan un golpe y cada hoyo tiene su par.",
        },
        {
          type: "ul",
          items: [
            "**Golpear:** arrastra hacia atrás desde tu bola, como un tirachinas. Cuanto más arrastras, más fuerte es el golpe; suelta para golpear. En el ordenador, las flechas apuntan y eligen la fuerza, y Espacio golpea.",
            "**Cámara:** arrastra en cualquier otro sitio para girar la cámara y pellizca (o usa la rueda del ratón) para el zoom. 🔭 mira adelante hacia el siguiente hoyo y ⟲ devuelve la cámara a tu bola.",
            "**Fácil, Medio y Difícil** juegan los 9 hoyos. En Fácil, unos puntos muestran por dónde rodará la bola y los hoyos la atraen desde más lejos. En Fácil y Medio el color de la flecha indica la fuerza (verde suave, amarillo medio, rojo fuerte); en Difícil es blanca, los molinos y obstáculos móviles van más rápido y la bola se recoge tras 6 golpes en vez de 8.",
            "**Diario:** seis hoyos del Parque de los Setos, iguales para todos cada día, para que compares resultados.",
            "**Fiesta:** elige Online y comparte el enlace para jugar el mismo hoyo con hasta 8 jugadores a la vez en cualquier recorrido, con tiempo en cada hoyo (Hops ocupa los asientos libres), o Fiesta contra Hops para jugar lo mismo sin conexión. Las bolas chocan entre sí y las cajas ? añaden sabotajes: Congelar, Ráfaga, Niebla, Cambio, Barro y Hoyo mini.",
            "**Enséñame:** Hops planea un golpe con la física real, dibuja la línea en el campo y te lo explica. Las rondas en las que Enséñame te ayudó cuentan como práctica.",
          ],
        },
        {
          type: "p",
          text: "Cada recorrido tiene sus trucos: laberintos de setos, puertas de molino, cortacéspedes y parterres en el Parque de los Setos; aspas que giran, barras láser que se deslizan, aceleradores y moco lento en Ciudad Neón; caídas desde un escalón, rampas de salto, baches, vagonetas y rocas que ruedan en Mesetas del Cañón; pendientes, hielo, nieve acumulada, bolas de nieve que ruedan y muñecos de nieve que caminan en Pico Helado. Algunos hoyos tienen una **caja ?**: pasa por ella para ganar un objeto (tu bolsa guarda tres). La **Bola fantasma** atraviesa topes, molinos y obstáculos móviles durante un golpe, el **Hoyo imán** atrae la bola desde más lejos, la **Bola pegajosa** se para antes y el **Mulligan** repite tu último golpe. Toca un objeto para activarlo en tu próximo golpe.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 180, power: 82 }] },
          alt: "Hoyo 6 de Mesetas del Cañón, Salto de meseta, visto desde arriba: un green partido en dos por un cañón profundo, con un puente de tablones estrecho arriba y una rampa de salto en el centro que apunta al otro lado. El tee está a la derecha con un acelerador delante y el hoyo a la izquierda. Una línea de puntos lima pasa por el acelerador y la rampa, cruza el cañón por el aire y rueda hasta el hoyo.",
          caption:
            "Hoyo 6, Salto de meseta. En vez del puente estrecho, un golpe firme por el acelerador y la rampa vuela sobre el cañón y entra en el hoyo.",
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
      "El par es el número de golpes que debería necesitar un buen jugador en un hoyo, normalmente de 2 a 4 en minigolf. Uno bajo par es un birdie y uno sobre par un bogey. En el Parque de los Setos de GameLake los 9 hoyos son par 29.",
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
      "La mayoría de recorridos tienen 18 hoyos y los más pequeños 9. GameLake tiene cuatro recorridos en 3D de 9 hoyos (Parque de los Setos, Ciudad Neón, Mesetas del Cañón y Pico Helado), y el Diario son seis hoyos seguidos.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
