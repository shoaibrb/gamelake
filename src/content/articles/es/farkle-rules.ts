import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-rules",
  slug: "reglas-del-farkle",
  game: "farkle",
  title: "Reglas del Farkle: cómo jugar al Diez mil con dados",
  seoTitle: "Reglas del Farkle (Diez mil): cómo se juega | GameLake",
  description:
    "Reglas del Farkle fáciles: qué necesitas, cómo es un turno, qué dados puntúan, dados calientes, qué es un Farkle, la regla de los 500 y ganar a 10.000.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "El Farkle es un juego de dados para **dos o más jugadores** con **seis dados**. En tu turno tiras los seis, **apartas al menos un dado que puntúe** (un 1 vale 100, un 5 vale 50, un trío vale la cara × 100) y luego eliges: **tirar los dados que quedan** para sumar más puntos o **guardar** lo que llevas. Si una tirada no tiene nada que puntúe, es un **Farkle**: pierdes todos los puntos de ese turno. El primero en llegar a **10.000 puntos** abre una última ronda, y gana la puntuación más alta.",
  sections: [
    {
      heading: "Qué necesitas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Seis dados normales** y un cubilete o una bandeja para tirarlos.",
            "**Dos o más jugadores**: el Farkle funciona con cualquier número, pero de 2 a 6 es lo más divertido.",
            "**Papel y bolígrafo** para apuntar los puntos (o juega al [Farkle en GameLake](/es/juegos/farkle/), que lo suma todo por ti).",
          ],
        },
        {
          type: "p",
          text: "El Farkle tiene muchos otros nombres: **Diez mil, 10.000, Zilch, Hot Dice, Dix mille, Zehntausend**. Las reglas de abajo son la versión moderna más habitual.",
        },
      ],
    },
    {
      heading: "Cómo es un turno",
      blocks: [
        {
          type: "ol",
          items: [
            "**Tira los seis dados.**",
            "**Aparta al menos un dado que puntúe** (o una combinación que puntúe). Puedes quedarte más de uno, pero cada dado que apartes debe puntuar, y los dados que puntúan tienen que salir en **la misma tirada**.",
            "**Decide: tirar o guardar.** Tira los dados que no apartaste para sumar más puntos, o guarda el total del turno y pasa los dados.",
            "**Sigue** mientras te atrevas. En cada tirada, aparta al menos un dado más que puntúe.",
            "Si una tirada **no tiene ningún dado que puntúe**, has hecho Farkle: tu turno termina y no te da ningún punto.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Tirada 1", dice: [1, 4, 5, 2, 6, 6], keep: [0, 2], pts: "+150" },
              { label: "Tirada 2", dice: [5, 5, 5, 2], keep: [0, 1, 2], pts: "+500" },
              { label: "Guardar", dice: [], pts: "650" },
            ],
          },
          alt: "Filas de dados. Tirada 1: 1, 4, 5, 2, 6, 6 con el 1 y el 5 rodeados en verde lima, más 150. Tirada 2, con cuatro dados: 5, 5, 5, 2 con los tres 5 rodeados, más 500. Después, Guardar: 650.",
          caption: "Aparta el 1 y el 5 (150), tira cuatro dados, saca tres 5 (500) y guarda 650 en vez de arriesgar un último dado.",
        },
      ],
    },
    {
      heading: "Qué dados puntúan",
      blocks: [
        {
          type: "table",
          head: ["Dados", "Puntos"],
          rows: [
            ["Cada 1", "100"],
            ["Cada 5", "50"],
            ["Tres 1", "1.000"],
            ["Tres 2 / 3 / 4 / 5 / 6", "200 / 300 / 400 / 500 / 600"],
            ["Cuatro iguales", "1.000"],
            ["Cinco iguales", "2.000"],
            ["Seis iguales", "3.000"],
            ["Escalera 1-2-3-4-5-6", "1.500"],
            ["Tres parejas", "1.500"],
            ["Cuatro iguales + pareja", "1.500"],
            ["Dos tríos", "2.500"],
          ],
          caption: "La puntuación moderna habitual del Farkle, la que usa GameLake.",
        },
        {
          type: "p",
          text: "Los 2, 3, 4 y 6 sueltos no puntúan; solo cuentan en un trío o en combinaciones mayores. Tienes todo el detalle con ejemplos en nuestra [tabla de puntuación del Farkle](/es/guias/puntuacion-farkle/).",
        },
      ],
    },
    {
      heading: "¿Qué es un Farkle?",
      blocks: [
        {
          type: "p",
          text: "Un **Farkle** es una tirada en la que no puntúa ningún dado: ni un 1, ni un 5, ni un trío, ni una combinación de seis dados. Cuando pasa, tu turno termina en el acto y **pierdes todos los puntos que apartaste en ese turno**. Los puntos que guardaste en turnos anteriores están a salvo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Tirada 1", dice: [1, 1, 3, 4, 6, 2], keep: [0, 1], pts: "+200" },
              { label: "Tirada 2", dice: [5, 2, 3, 4], keep: [0], pts: "+50" },
              { label: "Tirada 3", dice: [2, 3, 6], dim: [0, 1, 2], pts: "¡Farkle!", farkle: true },
            ],
          },
          alt: "Tirada 1: 1, 1, 3, 4, 6, 2 con los dos 1 rodeados, más 200. Tirada 2: 5, 2, 3, 4 con el 5 rodeado, más 50. Tirada 3: 2, 3, 6, todos atenuados, marcada como Farkle en naranja.",
          caption: "250 puntos acumulados y después tres dados sin nada que puntúe: un Farkle, y el turno vale 0.",
        },
      ],
    },
    {
      heading: "Dados calientes",
      blocks: [
        {
          type: "p",
          text: "Si consigues apartar **los seis dados** como dados que puntúan en un mismo turno, tienes **dados calientes**: recoge los seis y vuelve a tirarlos, conservando los puntos que llevas. No hay límite: puedes dar la vuelta una y otra vez, siempre que no hagas Farkle.",
        },
      ],
    },
    {
      heading: "Entrar en el marcador (opcional)",
      blocks: [
        {
          type: "p",
          text: "En muchas mesas se juega con una regla de la casa: **lo primero que guardes debe ser al menos 500 puntos**. Hasta entonces, tienes que seguir tirando hasta que tu turno llegue a 500 (o hacer Farkle en el intento). En GameLake es una opción llamada **500 para entrar en el marcador**, desactivada por defecto.",
        },
      ],
    },
    {
      heading: "Cómo se gana: 10.000 y la ronda final",
      blocks: [
        {
          type: "p",
          text: "El primer jugador que guarda **10.000 puntos o más** marca el objetivo. Cada uno de los demás tiene entonces **un último turno** para superarlo. Después, **gana la puntuación más alta**. Si persigues al líder en ese último turno, recuerda que tienes que pasarlo: quedarte cerca es lo mismo que perder.",
        },
      ],
    },
    {
      heading: "Variantes habituales",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tres parejas** valen a veces 750 en lugar de 1.500.",
            "**Cuatro, cinco o seis iguales** valen a veces el doble, el triple o el cuádruple que el trío.",
            "Algunas mesas añaden una **penalización por tres Farkles**: haz Farkle tres turnos seguidos y pierdes 1.000 puntos.",
            "Algunas partidas son más cortas, a **5.000** puntos.",
          ],
        },
        {
          type: "p",
          text: "Conviene acordar las variantes antes de empezar. Luego pon las reglas en práctica con nuestra [guía de estrategia del Farkle](/es/guias/estrategia-farkle/), o [juega al Farkle](/es/juegos/farkle/) contra Hops la tortuga.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántos dados se necesitan para jugar al Farkle?",
      "Seis dados normales. Tiras los seis al empezar cada turno y luego menos, a medida que apartas dados que puntúan.",
    ],
    [
      "¿Qué pasa cuando haces Farkle?",
      "Tu turno termina y pierdes todos los puntos que habías acumulado en ese turno. Los puntos guardados en turnos anteriores se mantienen.",
    ],
    [
      "¿Hay que apartar todos los dados que puntúan en el Farkle?",
      "No. Debes apartar al menos un dado que puntúe en cada tirada, pero puedes volver a tirar los demás. Si apartas menos, tienes más dados para la siguiente tirada.",
    ],
    [
      "¿Se pueden juntar dados de tiradas distintas para hacer un trío?",
      "No. Las combinaciones tienen que salir en una sola tirada. Dos 4 en una tirada y un 4 en la siguiente no puntúan nada.",
    ],
    [
      "¿Cuántos puntos hacen falta para ganar al Farkle?",
      "10.000 en el juego estándar. El primero en llegar abre una ronda final en la que cada uno de los demás tiene un turno más.",
    ],
    [
      "¿El Farkle es lo mismo que el Diez mil?",
      "Sí. Diez mil, Zilch, Hot Dice y Farkle son nombres de la misma familia de juegos de dados, con pequeñas diferencias en la puntuación.",
    ],
  ],
  related: ["farkle-scoring", "farkle-strategy", "how-to-play-ludo", "how-to-keep-score-in-dominoes"],
};

export default article;
