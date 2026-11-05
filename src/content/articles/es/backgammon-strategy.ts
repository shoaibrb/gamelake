import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "backgammon-strategy",
  slug: "estrategia-backgammon",
  game: "backgammon",
  title: "Estrategia de backgammon: aperturas, puntas y cubo de doblaje",
  seoTitle: "Estrategia de backgammon: consejos y aperturas | GameLake",
  description:
    "Estrategia de backgammon para principiantes: las mejores aperturas, hacer puntas, fichas sueltas, muros, la carrera y los pips, y cuándo doblar o aceptar.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La base de la estrategia del backgammon es **hacer puntas**: dos o más fichas en una punta están a salvo y bloquean a tu rival. Usa tus tiradas de apertura para hacer tu **punta 5, tu punta 4 y la punta de la barra** (7), no dejes **fichas sueltas** donde sea fácil comerlas y construye un **muro** (una fila de puntas) delante de las fichas de atrás de tu rival. Cuenta los **pips** para saber si te conviene correr o pelear. Con el cubo de doblaje, **dobla** cuando vayas claramente por delante y **acepta** si vas a ganar al menos uno de cada cuatro juegos más o menos.",
  sections: [
    {
      heading: "1. Haz puntas, sobre todo la punta 5",
      blocks: [
        {
          type: "p",
          text: "Una punta con dos o más de tus fichas no se puede comer y tu rival no puede caer en ella. Las puntas más valiosas están dentro y justo delante de tu casa: la **punta 5** (la \"punta de oro\"), la **punta 4** y la **punta de la barra** (7). Atrapan las fichas de atrás de tu rival y dan a tus fichas lugares seguros donde caer.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 24: 2, 13: 4, 8: 2, 6: 4, 5: 2, 7: 1 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 }, ring: [5, 6, 7, 8], dice: [3, 1] },
          alt: "Tus fichas después de unos cuantos movimientos: las puntas 5, 6, 7 y 8 están marcadas en verde lima, con dos o más fichas en la 5, la 6 y la 8 y una en la 7.",
          caption: "Puntas 5, 6 y 8 hechas, y una constructora en la 7: una ficha más allí y tienes cuatro puntas seguidas.",
        },
      ],
    },
    {
      heading: "2. Las mejores aperturas",
      blocks: [
        {
          type: "table",
          head: ["Tirada", "Mejor jugada", "Por qué"],
          rows: [
            ["3-1", "8/5, 6/5", "Hace tu punta 5"],
            ["4-2", "8/4, 6/4", "Hace tu punta 4"],
            ["6-1", "13/7, 8/7", "Hace la punta de la barra"],
            ["5-3", "8/3, 6/3", "Hace tu punta 3"],
            ["6-5", "24/13", "Pone a salvo una ficha de atrás"],
            ["6-4", "24/14 o 8/2, 6/2", "Corre, o hace la punta 2"],
            ["Otras", "Separa una ficha de atrás y baja una constructora", "Prepara nuevas puntas para el siguiente turno"],
          ],
          caption: "Aperturas estándar. \"8/5\" significa una ficha de la punta 8 a la punta 5.",
        },
      ],
    },
    {
      heading: "3. Cuidado con las fichas sueltas",
      blocks: [
        {
          type: "p",
          text: "Una ficha sola puede ser comida y volver al principio. Dejar una ficha suelta no siempre es un error (a menudo necesitas constructoras para hacer nuevas puntas), pero cuenta cuántas tiradas la comen. Una ficha suelta a 6 puntas de una ficha rival puede ser comida con 17 de las 36 tiradas posibles; una a 12 puntas, solo con 3.",
        },
        {
          type: "table",
          head: ["Distancia a la ficha rival", "Tiradas que la comen (de 36)"],
          rows: [
            ["1", "11"],
            ["3", "14"],
            ["6", "17"],
            ["7", "6"],
            ["9", "5"],
            ["12", "3"],
          ],
          caption: "A 6 puntas o menos, las fichas sueltas son fáciles de comer; a más de 6 están mucho más seguras.",
        },
      ],
    },
    {
      heading: "4. Construye un muro",
      blocks: [
        {
          type: "p",
          text: "Un **muro** (prime, en inglés) es una fila de puntas hechas. Seis seguidas forman un muro completo: ninguna ficha que quede detrás puede pasar. Incluso cuatro o cinco seguidas hacen que a las fichas de atrás de tu rival les cueste mucho escapar. Levantar un muro y luego comer una ficha atrapada detrás es una de las formas más habituales de ganar un gammon.",
        },
      ],
    },
    {
      heading: "5. Cuenta los pips: ¿correr o pelear?",
      blocks: [
        {
          type: "p",
          text: "Tu **cuenta de pips** es lo que les falta recorrer a todas tus fichas: suma el número de punta de cada ficha (una ficha en la barra cuenta 25). Al principio, cada lado tiene 167. Si vas muy por delante en la carrera, evita el contacto y corre a casa. Si vas detrás, mantén tus fichas de atrás y tus anclas donde todavía puedan comer algo. GameLake muestra la cuenta de pips de los dos lados en el tablero.",
        },
      ],
    },
    {
      heading: "6. Saca las fichas con seguridad",
      blocks: [
        {
          type: "p",
          text: "Si tu rival todavía tiene una ficha en tu casa o en la barra, saca con cuidado: vacía las puntas desde atrás (primero la punta 6) y evita dejar fichas solas. Cuando ya no hay contacto, simplemente saca todas las fichas que puedas en cada tirada.",
        },
      ],
    },
    {
      heading: "7. Cómo usar el cubo de doblaje",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dobla** cuando vayas claramente por delante pero el juego aún no esté decidido: una posición fuerte, una gran ventaja en pips o tu rival atrapado detrás de un muro.",
            "**Acepta** si todavía vas a ganar al menos un **25 %** de las veces. Aceptar y perder cuesta 2 puntos; abandonar cuesta 1 seguro.",
            "**Abandona** cuando sea probable que te hagan un gammon o casi seguro que vas a perder.",
            "Tener el cubo es una ventaja: solo tú puedes doblar la próxima vez.",
            "En el **juego Crawford** nadie puede doblar. Después, el jugador que va detrás debería doblar enseguida.",
          ],
        },
        {
          type: "p",
          text: "Practica con **Enséñame** en [Backgammon en GameLake](/es/juegos/backgammon/): Hops te sugiere una jugada o una decisión con el cubo y te explica por qué. Para lo básico, mira [cómo jugar al backgammon](/es/guias/como-jugar-backgammon/) y [cómo colocar las fichas](/es/guias/como-colocar-fichas-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor apertura del backgammon?",
      "El 3-1, jugando 8/5 y 6/5 para hacer tu punta 5. Muy cerca están el 4-2 (hace la punta 4) y el 6-1 (hace la punta de la barra).",
    ],
    [
      "¿Qué es un muro en el backgammon?",
      "Una fila de puntas hechas. Con un muro completo de seis seguidas, las fichas que quedan detrás no pueden pasar hasta que se rompa.",
    ],
    [
      "¿Cuándo hay que aceptar un doblaje en el backgammon?",
      "Cuando vas a ganar al menos uno de cada cuatro juegos más o menos. Por debajo de eso, abandonar pierde menos de media.",
    ],
    [
      "¿Qué es la cuenta de pips?",
      "El total de puntas que tus fichas aún tienen que recorrer para salir. Los dos jugadores empiezan con 167.",
    ],
    [
      "¿Hay que comer siempre una ficha suelta?",
      "Casi siempre, sobre todo en tu casa, pero no si al comer te quedas expuesto a que te coman de vuelta y eso cuesta más de lo que ganas.",
    ],
  ],
  related: ["how-to-play-backgammon", "how-to-set-up-backgammon", "ludo-strategy", "checkers-rules-jumps-kings"],
};

export default article;
