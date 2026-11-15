import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "parkour-race-tips",
  "slug": "consejos-carrera-de-parkour",
  "game": "rooftop",
  "title": "Consejos para carreras de parkour: cómo ganar en Rooftop Scramble",
  "seoTitle": "Consejos para ganar carreras de parkour | GameLake",
  "description": "Cómo ganar una carrera de parkour en Rooftop Scramble: escapa de la bandada, lee el tejado, contraataca empujones, lanza bien y juega en equipo en Dúos.",
  "answer": "Para ganar una carrera de parkour en [Rooftop Scramble](/es/juegos/rooftop-scramble/), **no seas el último**: la bandada de palomas elimina a quien va detrás, así que gana quien siga corriendo al final. **Mira un tejado por delante**, gira pronto, guarda el escudo para los huecos, **contraataca los empujones con Q**, lanza pan al que va justo delante y, en Dúos, **impulsa a tu compañero** por delante del grupo.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Ganar es no ser el último",
      "blocks": [
        {
          "type": "p",
          "text": "En [Rooftop Scramble](/es/juegos/rooftop-scramble/) no hay meta. La bandada de palomas persigue a los últimos, al principio algo más lenta que tú y cada vez más rápida, y a quien alcanza queda fuera. Así que una carrera se gana manteniéndose lejos de la cola, ronda tras ronda, hasta ser el último corredor (o equipo) en pie. Una gran ventaja está bien; una ventaja segura, mejor."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "flock": 2,
            "runners": [
              {
                "lane": 1,
                "d": 34,
                "tone": "rival"
              },
              {
                "lane": 0,
                "d": 24,
                "tone": "you",
                "label": "Tú"
              },
              {
                "lane": -1,
                "d": 11,
                "tone": "rival"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 7,
                "text": "La bandada atrapa al último"
              },
              {
                "lane": 0,
                "d": 17,
                "text": "Deja a alguien detrás"
              }
            ]
          },
          "alt": "Un tejado con tres corredores: un rival muy adelantado, tú en medio y otro rival cerca del final. La bandada de palomas está abajo, justo detrás del último.",
          "caption": "La bandada se lleva al último. No hace falta ir primero, solo ir por delante de alguien."
        }
      ]
    },
    {
      "heading": "2. Lee el tejado un segundo antes",
      "blocks": [
        {
          "type": "p",
          "text": "Casi todos los choques pasan por mirar a tu corredor en vez de al tejado que viene. Fíjate en el siguiente obstáculo, no en el que tienes encima."
        },
        {
          "type": "ul",
          "items": [
            "**Elige carril pronto.** Las cajas y las pilas de bidones tapan un carril entero, así que ponte en otro antes de llegar.",
            "**Gira pronto.** Desliza para la esquina en cuanto la veas venir; la flecha se pone verde cuando el giro cuenta. Deslizar hacia el giro al acercarte también te mueve un carril.",
            "**Deslízate por las claraboyas.** Deslizarte sobre el cristal te da velocidad; si corres encima, resbalas.",
            "**Carriles de fuera para las tirolinas.** En los huecos anchos la tirolina solo pasa por los carriles izquierdo y derecho."
          ]
        }
      ]
    },
    {
      "heading": "3. Guarda el escudo para los huecos",
      "blocks": [
        {
          "type": "p",
          "text": "El Escudo burbuja aguanta un golpe por ti: una valla, un palé, un chorro de vapor e incluso una caída en un hueco, de la que rebotas. Si vas cerca del final, guárdalo en vez de gastarlo en la primera valla, y dale uno de sobra a un compañero en apuros."
        },
        {
          "type": "tip",
          "text": "¿Alguien atrapado en la ropa tendida o en una trampilla? Pasa a través de él para liberarlo. Suma puntos de juego limpio y, en Dúos, puede ser tu compañero."
        }
      ]
    },
    {
      "heading": "4. Empujones y contraataques",
      "blocks": [
        {
          "type": "p",
          "text": "Pulsa Q (o el botón Empujar) al lado de un corredor o justo detrás de él. El empujón lo aparta un carril, hacia el lado contrario al tuyo, así que funciona mejor cuando en ese carril hay algo peligroso:"
        },
        {
          "type": "table",
          "head": [
            "Empújalo cuando…",
            "Qué pasa"
          ],
          "rows": [
            [
              "hay una valla, barra o caja justo delante en el carril al que lo empujas",
              "choca y cae"
            ],
            [
              "va en una tirolina",
              "cae al hueco"
            ],
            [
              "no hay nada en medio",
              "se tambalea y frena"
            ],
            [
              "pulsa Q a tiempo (botón rojo ¡CONTRAATACA!)",
              "el que cae eres tú"
            ]
          ]
        }
      ]
    },
    {
      "heading": "5. Lanza al que va justo delante",
      "blocks": [
        {
          "type": "p",
          "text": "La Bolsa de pan y el Globo de agua se lanzan a alguien que va delante. El globo lo empapa y lo frena, y si tiene una pared cerca, lo manda contra ella. El pan atrae a las palomas sobre quien recibe el golpe, ideal contra el que va justo delante cuando estás cerca del final. Lanzar te frena un poco, así que hazlo en un tramo despejado. Si un anillo rojo cae en tu carril, cámbiate."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "crumbs",
                "lane": 1,
                "d": 30,
                "len": 3
              }
            ],
            "runners": [
              {
                "lane": 1,
                "d": 30,
                "tone": "rival"
              },
              {
                "lane": 0,
                "d": 8,
                "tone": "you",
                "label": "Tú"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  11
                ],
                "to": [
                  0.9,
                  26
                ],
                "tone": "you"
              }
            ],
            "tags": [
              {
                "lane": -1,
                "d": 24,
                "text": "Lanza al que va delante"
              }
            ]
          },
          "alt": "Tú, abajo en el tejado, lanzas una bolsa de pan siguiendo una flecha hacia un rival más arriba en el carril derecho, que está sobre unas migas.",
          "caption": "Pan al que va delante; un anillo rojo en tu carril significa que te cambies."
        }
      ]
    },
    {
      "heading": "6. Dúos: impulsa a tu compañero",
      "blocks": [
        {
          "type": "p",
          "text": "En Dúos corres en equipo de dos. Os atravesáis y tus empujones nunca le dan a tu compañero. Ponte justo detrás de él y pulsa Q: lo lanzas en un gran salto hacia delante."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "runners": [
              {
                "lane": 0,
                "d": 15,
                "tone": "mate",
                "label": "Compañero"
              },
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "label": "Tú"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  18
                ],
                "to": [
                  0,
                  36
                ],
                "tone": "mate"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 4,
                "text": "Justo detrás: pulsa Q"
              }
            ]
          },
          "alt": "Tu compañero justo delante de ti en el carril central, con una flecha larga hacia arriba que muestra el salto tras pulsar Q.",
          "caption": "Justo detrás de tu compañero, Q lo lanza muy lejos."
        },
        {
          "type": "ul",
          "items": [
            "Si la bandada está cerca, impulsa al que va más atrás: a tu equipo le basta con un corredor en pie.",
            "Id por el mismo carril en las rectas para tener siempre un impulso listo.",
            "Da los potenciadores (R) a quien más los necesite."
          ]
        }
      ]
    },
    {
      "heading": "7. Practica y luego reta a tus amigos",
      "blocks": [
        {
          "type": "p",
          "text": "Corre contra Hops con 4, 6 u 8 corredores para aprenderte los tejados; después toca **Jugar con amigos** y comparte la invitación. Caben hasta 8 personas en un grupo y Hops ocupa los sitios libres. [Juega a Rooftop Scramble](/es/juegos/rooftop-scramble/) y descubre quién es el último en caer del tejado."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cómo se gana en Rooftop Scramble?",
      "Siendo el último corredor (o equipo) que siga corriendo. La bandada de palomas elimina a quien va detrás, así que lo que gana es mantenerse lejos de la cola."
    ],
    [
      "¿Cómo se contraataca un empujón?",
      "Cuando alguien te empuja aparece un botón rojo ¡CONTRAATACA!. Pulsa Q o tócalo a tiempo y el que cae es quien te empujaba."
    ],
    [
      "¿Para qué sirve el pan?",
      "La Bolsa de pan atrae a las palomas sobre quien recibe el golpe: lo rodean y lo frenan. No pases por tus propias migas."
    ],
    [
      "¿Cómo se impulsa al compañero en Dúos?",
      "Ponte justo detrás de tu compañero y pulsa Q. En vez de empujarlo, lo lanzas en un gran salto hacia delante."
    ]
  ],
  "related": [
    "how-to-play-rooftop-scramble",
    "dinosaur-game-high-score-tips",
    "ragdoll-fight-tips"
  ]
};

export default article;
