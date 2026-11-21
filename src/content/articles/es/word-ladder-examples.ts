import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-examples",
  slug: "ejemplos-escalera-de-palabras",
  game: "wordladder",
  title: "Ejemplos de escalera de palabras: 14 retos con soluciones",
  seoTitle: "Escalera de palabras: 14 ejemplos con soluciones | GameLake",
  description:
    "14 escaleras de palabras con soluciones en tres niveles: de 3 letras para niños, de 4 y de 5 letras. Para imprimir, con todas las respuestas comprobadas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Aquí tienes **14 escaleras de palabras con soluciones**, en tres niveles: escaleras de 3 letras para niños y principiantes, de 4 letras y, más difíciles, de 5 letras. En cada una, cambia una letra cada vez para ir de la palabra inicial a la meta, formando una palabra real en cada paso. El número de pasos indicado es el mínimo posible, y **las soluciones están al final de la página**.",
  sections: [
    {
      heading: "Cómo resolver estos retos",
      blocks: [
        {
          type: "p",
          text: "Cada reto te da una **palabra inicial**, una **palabra meta** y el número de pasos de la solución más corta. Cambia exactamente una letra por paso, deja las demás en su sitio y asegúrate de que cada palabra existe. Las tildes no cuentan (DÍA se escribe DIA), pero la Ñ sí es una letra propia. Aquí tienes un ejemplo resuelto que no está entre los retos:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["SOL", "SON", "SIN", "FIN"],
            focus: ["1,2", "2,1", "3,0"],
            found: [["0,0", "0,2"], ["3,0", "3,2"]],
          },
          alt: "Una escalera de 3 letras leída de arriba abajo: SOL, SON, SIN, FIN. SOL y FIN están resaltadas, y la letra cambiada de cada fila lleva un círculo dorado.",
          caption: "De SOL a FIN en tres pasos: cambia la L, luego la O y luego la S.",
        },
        {
          type: "tip",
          text: "Antes de empezar, compara las dos palabras letra por letra. Si se diferencian en tres letras, necesitas al menos tres pasos. Si el reto pide más, una letra tendrá que cambiar dos veces.",
        },
      ],
    },
    {
      heading: "Nivel 1: escaleras de 3 letras (ideales para niños)",
      blocks: [
        {
          type: "p",
          text: "Las palabras cortas y cotidianas hacen de estas escaleras un buen comienzo para niños y principiantes. Di cada palabra nueva en voz alta: ayuda a oír si existe.",
        },
        {
          type: "table",
          head: ["N.º", "Inicio", "Meta", "Pasos"],
          rows: [
            ["1", "DIA", "MES", "3"],
            ["2", "OJO", "AMA", "3"],
            ["3", "PEZ", "MAR", "3"],
            ["4", "AVE", "AÑO", "3"],
            ["5", "MIL", "VEZ", "4"],
          ],
          caption: "Nivel 1: cambia una letra en cada paso. Soluciones al final.",
        },
      ],
    },
    {
      heading: "Nivel 2: escaleras de 4 letras",
      blocks: [
        {
          type: "p",
          text: "Con cuatro letras hay más palabras entre las que elegir, pero también más formas de perderse. Atento al cambio de vocal: suele ser el paso que más cuesta encontrar.",
        },
        {
          type: "table",
          head: ["N.º", "Inicio", "Meta", "Pasos"],
          rows: [
            ["6", "RANA", "SAPO", "3"],
            ["7", "MANO", "PELO", "3"],
            ["8", "CAMA", "PISO", "4"],
            ["9", "BOCA", "CARA", "4"],
            ["10", "NUBE", "NADA", "6"],
          ],
          caption: "Nivel 2: palabras de cuatro letras. Algunas necesitan un desvío, en el que una letra cambia dos veces.",
        },
      ],
    },
    {
      heading: "Nivel 3: escaleras de 5 letras",
      blocks: [
        {
          type: "p",
          text: "Las palabras de cinco letras tienen muchas menos vecinas, así que estas escaleras son más largas y tendrás que planear varios pasos por adelantado. Trabajar hacia atrás desde la meta ayuda mucho.",
        },
        {
          type: "table",
          head: ["N.º", "Inicio", "Meta", "Pasos"],
          rows: [
            ["11", "NIEVE", "QUESO", "5"],
            ["12", "POBRE", "PERRO", "5"],
            ["13", "PACTO", "JUNTO", "5"],
            ["14", "JUNIO", "LISTA", "6"],
          ],
          caption: "Nivel 3: palabras de cinco letras. La última es la más larga del nivel.",
        },
      ],
    },
    {
      heading: "Para usarlas como ficha imprimible",
      blocks: [
        {
          type: "ul",
          items: [
            "Imprime esta página o copia cada palabra inicial y cada meta en un papel, con una línea en blanco por paso entre ellas.",
            "Dobla la hoja o tapa la parte de abajo antes de repartirla: todas las soluciones están en la última sección.",
            "Con los más pequeños, quédate en el nivel 1 y deja que comprueben las palabras en un diccionario ilustrado.",
            "En clase, las escaleras son una forma tranquila de practicar ortografía y sonidos vocálicos. Prueba a cronometrar una ronda o deja que las parejas compitan con la misma escalera.",
            "Cualquier solución que siga las reglas y use el mismo número de pasos es tan buena como la nuestra.",
          ],
        },
      ],
    },
    {
      heading: "Soluciones",
      blocks: [
        {
          type: "p",
          text: "Cada solución es una escalera de la longitud mínima, comprobada con las listas de palabras de GameLake. Algunos retos tienen más de una solución igual de corta, así que la tuya puede ser distinta y estar bien.",
        },
        {
          type: "h3",
          text: "Soluciones del nivel 1",
        },
        {
          type: "table",
          head: ["N.º", "Solución"],
          rows: [
            ["1", "DIA → MIA → MIS → MES"],
            ["2", "OJO → AJO → AMO → AMA"],
            ["3", "PEZ → PAZ → PAR → MAR"],
            ["4", "AVE → AME → AMO → AÑO"],
            ["5", "MIL → MIO → VIO → VEO → VEZ"],
          ],
        },
        {
          type: "h3",
          text: "Soluciones del nivel 2",
        },
        {
          type: "table",
          head: ["N.º", "Solución"],
          rows: [
            ["6", "RANA → SANA → SANO → SAPO"],
            ["7", "MANO → MALO → PALO → PELO"],
            ["8", "CAMA → CASA → PASA → PASO → PISO"],
            ["9", "BOCA → BOLA → BALA → CALA → CARA"],
            ["10", "NUBE → SUBE → SUBA → SUDA → DUDA → DADA → NADA"],
          ],
        },
        {
          type: "h3",
          text: "Soluciones del nivel 3",
        },
        {
          type: "table",
          head: ["N.º", "Solución"],
          rows: [
            ["11", "NIEVE → NUEVE → NUEVO → HUEVO → HUESO → QUESO"],
            ["12", "POBRE → COBRE → CORRE → CORRO → CERRO → PERRO"],
            ["13", "PACTO → PASTO → GASTO → GUSTO → JUSTO → JUNTO"],
            ["14", "JUNIO → JUNTO → PUNTO → PUNTA → PINTA → PISTA → LISTA"],
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["DIA", "MIA", "MIS", "MES"],
                focus: ["1,0", "2,2", "3,1"],
                found: [["0,0", "0,2"], ["3,0", "3,2"]],
              },
              alt: "La solución 1 como escalera: DIA, MIA, MIS, MES, con la letra cambiada rodeada en cada fila.",
              caption: "Solución 1: cada letra cambia una vez.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["CAMA", "CASA", "PASA", "PASO", "PISO"],
                focus: ["1,2", "2,0", "3,3", "4,1"],
                found: [["0,0", "0,3"], ["4,0", "4,3"]],
              },
              alt: "La solución 8 como escalera: CAMA, CASA, PASA, PASO, PISO, con la letra cambiada rodeada en cada fila.",
              caption: "Solución 8: las cuatro letras cambian una vez cada una.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["POBRE", "COBRE", "CORRE", "CORRO", "CERRO", "PERRO"],
                focus: ["1,0", "2,2", "3,4", "4,1", "5,0"],
                found: [["0,0", "0,4"], ["5,0", "5,4"]],
              },
              alt: "La solución 12 como escalera: POBRE, COBRE, CORRE, CORRO, CERRO, PERRO, con la letra cambiada rodeada en cada fila. La primera letra aparece rodeada dos veces.",
              caption: "Solución 12: la P se convierte en C y luego vuelve.",
            },
          ],
        },
      ],
    },
    {
      heading: "Crea tu propia escalera de palabras",
      blocks: [
        {
          type: "ol",
          items: [
            "Elige dos palabras de la misma longitud que vayan juntas: una pareja (RANA, SAPO), un tema (PEZ, MAR) o algo divertido (NIEVE, QUESO).",
            "Intenta unirlas, escribiendo cada paso debajo del anterior.",
            "Cuando encuentres una escalera, busca otra más corta. La más corta que encuentres es tu par.",
            "Intercámbiala con un amigo y miren quién la sube en menos pasos.",
          ],
        },
        {
          type: "p",
          text: "No todas las parejas se pueden unir, y algunas necesitan desvíos sorprendentemente largos. Para tener escaleras sin fin y siempre resolubles, juega a [Escalera de palabras en GameLake](/es/juegos/escalera-de-palabras/): tiene niveles Fácil, Medio y Difícil y una escalera diaria nueva cada día. ¿Eres nuevo en el juego? Empieza por [cómo jugar a la escalera de palabras](/es/guias/como-jugar-escalera-de-palabras/) y luego mira los [trucos para la escalera de palabras](/es/guias/trucos-escalera-de-palabras/). Si te gusta este tipo de reto, prueba después a [resolver palabras desordenadas](/es/guias/como-resolver-palabras-desordenadas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Qué es un ejemplo de escalera de palabras?",
      "De DIA a MES: DIA, MIA, MIS, MES. Cada paso cambia una letra y forma una palabra real, y la escalera termina en la palabra meta.",
    ],
    [
      "¿Una escalera de palabras puede tener más de una solución?",
      "Sí. Muchos retos tienen varias soluciones igual de cortas. Cualquier escalera que siga las reglas y use el mismo número de pasos es correcta.",
    ],
    [
      "¿Qué escaleras de palabras son buenas para niños?",
      "Las de 3 letras con palabras conocidas, como DIA a MES u OJO a AMA. Las del nivel 1 de esta página se resuelven en tres o cuatro pasos con palabras que los niños ya conocen.",
    ],
    [
      "¿Cómo compruebo una solución?",
      "Comprueba que cada palabra existe, que cada una se diferencia de la anterior en exactamente una letra y que las letras siguen en el mismo sitio.",
    ],
    [
      "¿Dónde puedo jugar a la escalera de palabras en línea?",
      "Escalera de palabras de GameLake es gratis en el navegador, con tres niveles, una escalera diaria y carreras contra amigos.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-tips", "how-to-unscramble-words", "word-search-for-kids"],
};

export default article;
