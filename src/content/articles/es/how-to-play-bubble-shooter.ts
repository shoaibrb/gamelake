import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "como-jugar-bubble-shooter",
  game: "bubbleshooter",
  title: "Cómo jugar a Bubble Shooter: reglas y consejos",
  seoTitle: "Cómo jugar a Bubble Shooter: reglas y consejos | GameLake",
  description:
    "Reglas de Bubble Shooter para principiantes: apuntar y rebotar, juntar tres, burbujas que caen, el techo que baja, los puntos, las estrellas y los niveles.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En Bubble Shooter apuntas con un lanzador desde la parte de abajo de la pantalla y disparas burbujas de colores hacia el tablero. Una burbuja se pega donde toca y, cuando se junta con **tres o más del mismo color**, explotan. Las burbujas que se quedan colgando sin nada que las sujete caen y dan puntos extra. Cada pocos disparos **el techo baja una fila**: limpia todas las burbujas antes de que alguna cruce la línea de abajo.",
  sections: [
    {
      heading: "El objetivo",
      blocks: [
        {
          type: "p",
          text: "Del techo de la pantalla cuelga un montón de burbujas. Tu tarea es limpiarlas todas. Ganas cuando la última burbuja explota o cae, y pierdes si alguna burbuja acaba por debajo de la línea discontinua que hay cerca del lanzador. La idea viene del arcade Puzzle Bobble de 1994, y desde entonces han salido infinidad de versiones. Esta guía explica las reglas del [Bubble Shooter de GameLake](/es/juegos/bubble-shooter/), que sigue la fórmula clásica.",
        },
      ],
    },
    {
      heading: "Apuntar y disparar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Apunta** arrastrando (o manteniendo pulsado) en cualquier sitio por encima del lanzador. Una línea de puntos muestra el camino que hará la burbuja.",
            "**Dispara** soltando. En el ordenador también puedes apuntar con las flechas y disparar con la barra espaciadora.",
            "**Rebota** los disparos en las paredes laterales para llegar a burbujas a las que no llegas de frente. La línea de puntería muestra el primer rebote.",
            "La burbuja vuela hasta tocar otra burbuja o el techo, y entonces se pega en el hueco más cercano.",
          ],
        },
        {
          type: "p",
          text: "El tablero está ordenado como un panal: filas de 9 burbujas se alternan con filas de 8 desplazadas media burbuja a la derecha, así que cada burbuja puede tocar hasta otras seis.",
        },
      ],
    },
    {
      heading: "Juntar tres: cómo explotan las burbujas",
      blocks: [
        {
          type: "p",
          text: "Cuando tu burbuja cae tocando otras del **mismo color**, cuenta todo el grupo unido, incluida la burbuja nueva. Con tres o más, el grupo explota. Con dos no basta: la burbuja se queda ahí, lo que aún puede servir como comienzo de un futuro trío.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "Un tablero de burbujas de colores. El lanzador tiene una burbuja azul con forma de gota, apuntando a un hueco junto a dos burbujas azules. La burbuja nueva y las dos azules que toca están rodeadas en verde.",
          caption:
            "La burbuja azul cae junto a dos azules. Eso forma un grupo de tres, así que explotan las tres.",
        },
        {
          type: "p",
          text: "En GameLake cada color tiene además su propio símbolo: un corazón rosa, una estrella amarilla, una hoja verde, una gota azul, una luna morada y una flor naranja, así que puedes juntarlas por la forma además de por el color.",
        },
      ],
    },
    {
      heading: "Burbujas que caen",
      blocks: [
        {
          type: "p",
          text: "Después de una explosión, todas las burbujas que ya no están unidas al techo, a través de una cadena de otras burbujas, caen del tablero. Da igual su color. Las burbujas que caen puntúan el doble, y son la forma de limpiar rápido los niveles grandes.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "Un tablero en el que un racimo de siete burbujas cuelga de dos burbujas azules de arriba. El disparo completa un grupo azul de tres, rodeado en verde, y las siete burbujas que cuelgan debajo están rodeadas con líneas naranjas discontinuas.",
          caption:
            "Explotar las tres azules (verde) suelta las siete burbujas de debajo (naranja discontinuo). En GameLake este disparo vale 240 puntos antes del multiplicador de dificultad.",
        },
      ],
    },
    {
      heading: "El techo y la línea",
      blocks: [
        {
          type: "p",
          text: "Cada disparo descuenta hacia la siguiente **bajada del techo**: cuando la cuenta llega a cero, todo el tablero baja una fila. Los puntos bajo el lanzador muestran cuántos disparos quedan, y cuentan **todos** los disparos, también los que explotan algo.",
        },
        {
          type: "p",
          text: "Si una burbuja acaba por debajo de la línea discontinua, se acaba la partida. Así que vigila tus burbujas **más bajas**, no la altura media del tablero: una sola tira que cuelga por el centro llega antes que nada a la línea.",
        },
      ],
    },
    {
      heading: "Cambiar y la siguiente burbuja",
      blocks: [
        {
          type: "p",
          text: "Siempre puedes ver la **siguiente** burbuja junto al lanzador. Toca el lanzador (o pulsa Cambiar, o la S en el teclado) para intercambiarlas. Cambiar es gratis y puedes hacerlo tantas veces como quieras antes de disparar.",
        },
        {
          type: "p",
          text: "El lanzador solo carga colores que **siguen en el tablero**. Cuando eliminas la última burbuja de un color, ese color deja de salir, así que el final de un nivel se vuelve más fácil a medida que desaparecen colores.",
        },
      ],
    },
    {
      heading: "Niveles de dificultad y el Diario",
      blocks: [
        {
          type: "table",
          head: [
            "Nivel",
            "Colores",
            "Filas al empezar",
            "El techo baja cada",
            "Línea de puntería",
            "Puntos ×",
          ],
          rows: [
            ["Fácil", "4", "6", "10 disparos", "Completa, hasta donde se pega", "1"],
            ["Medio", "5", "7", "7 disparos", "Media", "2"],
            ["Difícil", "6", "8", "6 disparos", "Corta", "3"],
            ["Diario", "5", "7", "7 disparos", "Media", "2"],
          ],
          caption:
            "El nivel Diario es igual para todos los jugadores, cambia a medianoche y tiene su propia clasificación.",
        },
        {
          type: "p",
          text: "Además, Fácil empieza con montones más grandes del mismo color, así que hay más parejas ya preparadas. En Difícil los colores están más mezclados y la línea de puntería más corta te obliga a calcular tú los disparos largos y los rebotes.",
        },
      ],
    },
    {
      heading: "Puntos y estrellas",
      blocks: [
        {
          type: "table",
          head: ["Qué pasa", "Puntos"],
          rows: [
            ["Cada burbuja que explota", "10"],
            ["Cada burbuja que cae", "20"],
            ["Caen seis o más de un disparo", "+10 más por cada una"],
            ["Limpiar el tablero", "500 de bonus"],
          ],
          caption:
            "Después todo se multiplica por el multiplicador del nivel: ×1 en Fácil, ×2 en Medio y en el Diario, ×3 en Difícil.",
        },
        {
          type: "p",
          text: "Cuando limpias el tablero también consigues **de una a tres estrellas**, según cuántos disparos hayas usado comparado con cuántas burbujas había al principio. No uses más disparos que el 30 % de las burbujas iniciales para tres estrellas, o el 50 % para dos. En Fácil, con 51 burbujas al empezar, son 15 disparos o menos para tres estrellas.",
        },
      ],
    },
    {
      heading: "Cinco consejos para principiantes",
      blocks: [
        {
          type: "ol",
          items: [
            "**Apunta a lo que sostiene a las demás.** Explotar tres burbujas cerca de arriba puede tirar un racimo entero, por muchos más puntos que explotar tres abajo.",
            "**Usa las paredes.** Un disparo con rebote lleva tu burbuja detrás de los bloqueos y debajo de los salientes.",
            "**Mira la siguiente burbuja antes de disparar.** Si la actual no tiene ningún buen sitio, cámbiala.",
            "**Deja los colores incómodos** junto a burbujas del mismo color, o en los lados, nunca en el centro, donde estorban los siguientes disparos.",
            "**Vigila la cuenta atrás.** Justo antes de que baje el techo, ocúpate de lo que cuelgue más abajo.",
          ],
        },
        {
          type: "p",
          text: "Para saber más de rebotes, de pensar dos burbujas por delante y de conseguir tres estrellas, lee nuestros [trucos de Bubble Shooter](/es/guias/trucos-bubble-shooter/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega a Bubble Shooter?",
      "Apunta el lanzador y dispara burbujas al tablero. Cuando una burbuja se junta con tres o más del mismo color, explotan, y las burbujas que se quedan colgando caen. Limpia todo el tablero antes de que alguna burbuja cruce la línea de abajo.",
    ],
    [
      "¿Cuántas burbujas hay que juntar?",
      "Tres o más del mismo color, contando la burbuja que acabas de disparar. Dos de un color se quedan en el tablero.",
    ],
    [
      "¿Por qué caen burbujas sin explotar?",
      "Las burbujas tienen que estar unidas al techo a través de otras burbujas. Cuando explotas las que sostienen un grupo, todo lo de debajo cae, sea del color que sea.",
    ],
    [
      "¿Cuándo baja el techo?",
      "Después de un número fijo de disparos: cada 10 en Fácil, cada 7 en Medio y en el Diario, y cada 6 en Difícil. Los puntos bajo el lanzador hacen la cuenta atrás.",
    ],
    [
      "¿Cómo se consiguen tres estrellas en Bubble Shooter?",
      "Limpia el tablero sin usar más disparos que el 30 % de las burbujas que había al principio. Tirar grandes racimos de burbujas es la forma de conseguirlo.",
    ],
    [
      "¿Bubble Shooter es gratis en GameLake?",
      "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
