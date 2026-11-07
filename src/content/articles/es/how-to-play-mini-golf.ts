import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "reglas-del-minigolf",
  game: "minigolf",
  title: "Reglas del minigolf: cómo se juega, el par y la puntuación",
  seoTitle: "Reglas del minigolf: cómo se juega y el par | GameLake",
  description:
    "Reglas del minigolf explicadas fácil: cómo golpear, qué es el par, cómo se apuntan los golpes, penalizaciones, birdies, bogeys y el hoyo en uno.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "En el minigolf hay que llevar la bola desde la salida hasta el hoyo con los menos golpes posibles. Cada hoyo tiene un **par**, el número de golpes que necesita un buen jugador (normalmente 2 o 3). Cuenta todos los golpes, suma **un golpe de penalización** si la bola cae al agua o sale del campo, y al final de todos los hoyos **gana el total más bajo**.",
  sections: [
    {
      heading: "Las reglas básicas",
      blocks: [
        {
          type: "p",
          text: "El minigolf (también llamado golf miniatura) es golf solo con el putt, los golpes suaves sobre el green. Cada hoyo es una pista corta con paredes, con la salida en un extremo y el hoyo en el otro, y obstáculos por medio: rampas, topes, túneles, agua y el famoso molino.",
        },
        {
          type: "ol",
          items: [
            "Coloca la bola en la salida (la alfombrilla de inicio) y golpéala hacia el hoyo.",
            "Juega la bola desde donde se pare. Cada golpe cuenta como un **golpe** en tu tarjeta, aunque sea un toquecito.",
            "Sigue golpeando hasta que la bola caiga en el hoyo. Hoyo terminado.",
            "Apunta los golpes que te ha costado el hoyo y pasen todos al siguiente.",
            "Después del último hoyo (normalmente el 9 o el 18), suma los golpes. **Gana el total más bajo**.",
          ],
        },
        {
          type: "p",
          text: "Los campos de verdad añaden algunas normas propias, y cambian de un sitio a otro. Las más habituales: espera a que la bola se pare antes de volver a golpear, juega primero quien esté más lejos del hoyo, una bola pegada a una pared se puede separar la longitud de la cabeza del palo, y hay un **máximo de golpes por hoyo** (a menudo 6) para que un hoyo difícil no retrase a todo el mundo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 270, power: 72.5 }],
          },
          alt: "Un hoyo de minigolf visto desde arriba: una plataforma verde rodeada por un muro de piedra, un muelle de madera estrecho que cruza agua abierta por el centro, la salida abajo y el hoyo con una bandera verde lima arriba. Una línea de puntos va recta desde la bola en la salida, por encima del muelle, hasta el hoyo.",
          caption:
            "El hoyo 3 del recorrido Fácil de GameLake: salida abajo, hoyo arriba y agua abierta junto al muelle. Un golpe recto y de fuerza media entra para un hoyo en uno.",
        },
      ],
    },
    {
      heading: "¿Qué significa par en el minigolf?",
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
          text: "En GameLake, cada par lo fijó un programa que juega el hoyo con la física real del juego: el par es el menor número de golpes usando tiros que siguen funcionando aunque la puntería o la fuerza fallen un poco, no un tiro milagroso de uno entre mil.",
        },
      ],
    },
    {
      heading: "Cómo se apuntan los golpes",
      blocks: [
        {
          type: "p",
          text: "Usa una tarjeta con una fila por jugador y una columna por hoyo. Después de cada hoyo, apunta cuántos golpes te costó, incluidos los de penalización. Al final, suma cada fila. Ayuda escribir el par de cada hoyo arriba para que todos vean cómo van mientras juegan.",
        },
        {
          type: "table",
          head: ["Hoyo", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Total"],
          rows: [
            ["Par", "2", "2", "2", "2", "2", "2", "2", "3", "3", "20"],
            ["Ana", "2", "3", "1", "2", "2", "4", "2", "3", "3", "22"],
            ["Ben", "3", "2", "2", "2", "3", "2", "2", "4", "3", "23"],
          ],
          caption:
            "Una tarjeta rellena. Gana Ana con 22, dos sobre par, a pesar del 4 en el hoyo 6.",
        },
        {
          type: "p",
          text: "En el juego, la tarjeta se rellena sola debajo del recorrido. Cada casilla se pone verde azulado si haces menos del par y dorada con un hoyo en uno, y el total respecto al par aparece encima del recorrido mientras juegas.",
        },
      ],
    },
    {
      heading: "Penalizaciones: agua, fuera del campo y límite de golpes",
      blocks: [
        {
          type: "p",
          text: "Si la bola cae al agua o sale rebotando del campo, **sumas un golpe de penalización** y vuelves a jugar desde donde golpeaste (en algunos campos puedes dejarla cerca del sitio por donde salió). Así que un chapuzón cuesta dos golpes en total: el golpe en sí y la penalización.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 247, power: 70, tone: "bad" }],
          },
          alt: "El mismo hoyo. Una línea de puntos naranja sale de la salida apuntando demasiado a la izquierda, sube junto al muro y cae por el lado del muelle de madera al agua, donde un círculo naranja marca el chapuzón.",
          caption:
            "Si apuntas un poco demasiado a la izquierda, la bola cae por el borde del muelle. Eso es el golpe más uno de penalización, y el siguiente golpe vuelve a ser desde la salida.",
        },
        {
          type: "ul",
          items: [
            "**Agua o fuera del campo:** +1 golpe, y vuelves a jugar desde donde golpeaste.",
            "**Límite de golpes:** casi todos los campos ponen un máximo por hoyo, a menudo 6. En GameLake el límite es 10: después se recoge la bola y te apuntas 10 en ese hoyo.",
            "**Obstáculos que se mueven:** si un aspa del molino o un tronco que se mueve te devuelve la bola, no hay penalización. Simplemente la juegas desde donde se pare.",
          ],
        },
      ],
    },
    {
      heading: "Cómo funciona el hoyo en uno",
      blocks: [
        {
          type: "p",
          text: "Un hoyo en uno es meter la bola en el hoyo con el primer golpe. En el minigolf son mucho más frecuentes que en el golf de verdad, porque los hoyos son cortos y las paredes pueden guiar la bola. La velocidad importa tanto como la puntería: una bola que llega al hoyo demasiado rápida salta por encima.",
        },
        {
          type: "p",
          text: "Algunos campos dan un premio por un hoyo en uno en el último hoyo. En GameLake, el hoyo en uno es el resultado que más puntos da, Hops lanza fuegos artificiales y aparece como una casilla dorada en tu tarjeta.",
        },
      ],
    },
    {
      heading: "El minigolf en GameLake",
      blocks: [
        {
          type: "p",
          text: "El [Minigolf](/es/juegos/minigolf/) de GameLake pone los hoyos sobre nenúfares, muelles de madera y caminos de piedra en un lago. Se juega con las mismas reglas: gana quien use menos golpes, el agua cuesta un golpe y cada hoyo tiene su par.",
        },
        {
          type: "ul",
          items: [
            "**Golpear:** arrastra hacia atrás desde cualquier punto del campo, como un tirachinas, y suelta. La flecha marca la dirección y la fuerza.",
            "**Fácil, Medio y Difícil** son recorridos de nueve hoyos. Fácil tiene paredes por todas partes y una línea de puntos que muestra el comienzo de cada golpe; Medio y Difícil añaden agua abierta, troncos, molinos y cuestas.",
            "**Diario:** un recorrido nuevo de nueve hoyos cada día, igual para todos, con tres hoyos fáciles, tres medios y tres difíciles.",
            "**2–4 jugadores:** pásense un mismo móvil. Cada jugador termina el hoyo por turnos y la tarjeta compartida guarda los golpes de todos.",
            "**Carrera:** juega los mismos nueve hoyos que alguien online a la vez. Gana quien use menos golpes; terminar más hoyos gana a terminar menos.",
            "**Enséñame:** Hops dibuja una buena línea y una buena fuerza para tu próximo golpe y te explica por qué funciona.",
          ],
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
      "Lleva la bola desde la salida hasta el hoyo con los menos golpes posibles, jugándola siempre desde donde se pare. Cada golpe cuenta, el agua o salir del campo suma un golpe de penalización y, al final de todos los hoyos, gana el total más bajo.",
    ],
    [
      "¿Qué es el par en el minigolf?",
      "El par es el número de golpes que debería necesitar un buen jugador en un hoyo, normalmente 2 o 3 en el minigolf. Uno menos que el par es un birdie y uno más, un bogey.",
    ],
    [
      "¿Hay un máximo de golpes en el minigolf?",
      "Casi todos los campos lo ponen, a menudo 6 golpes por hoyo, para que los hoyos lentos no retrasen al grupo. En GameLake el límite es 10, y después se recoge la bola.",
    ],
    [
      "¿Qué pasa si la bola cae al agua en el minigolf?",
      "Sumas un golpe de penalización y vuelves a jugar desde el sitio desde el que golpeaste, así que el chapuzón cuesta dos golpes en total.",
    ],
    [
      "¿Qué es un buen resultado en el minigolf?",
      "Terminar en el par del recorrido o cerca es una ronda muy buena. Para la mayoría de jugadores aficionados es normal acabar unos golpes por encima, y un solo hoyo en uno ya convierte cualquier ronda en una buena ronda.",
    ],
    [
      "¿Cuántos hoyos tiene un campo de minigolf?",
      "La mayoría tienen 18 hoyos, y los más pequeños 9. Todos los recorridos de GameLake, incluido el Diario, tienen 9 hoyos.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
