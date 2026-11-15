import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "parkour-race-tips",
  "slug": "astuces-course-de-parkour",
  "game": "rooftop",
  "title": "Astuces pour la course de parkour : comment gagner à Rooftop Scramble",
  "seoTitle": "Astuces course de parkour : comment gagner | GameLake",
  "description": "Comment gagner une course de parkour dans Rooftop Scramble : échappe aux pigeons, lis le toit tôt, contre les poussées et joue en équipe en Duos.",
  "answer": "Pour gagner une course de parkour dans [Rooftop Scramble](/fr/jeux/rooftop-scramble/), **ne sois pas dernier** : la nuée de pigeons élimine l'arrière de la course, donc le vainqueur est celui qui court encore à la fin. **Regarde un toit à l'avance**, tourne tôt, garde ton bouclier pour les vides, **contre les poussées avec Q**, lance du pain sur le coureur juste devant et, en Duos, **propulse ton coéquipier** devant le peloton.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Gagner, c'est ne pas être dernier",
      "blocks": [
        {
          "type": "p",
          "text": "Il n'y a pas de ligne d'arrivée dans [Rooftop Scramble](/fr/jeux/rooftop-scramble/). La nuée de pigeons chasse l'arrière de la course, un peu plus lente que toi au début et plus rapide ensuite, et celui qu'elle rattrape est éliminé. Une course se gagne donc en restant loin de l'arrière, manche après manche, jusqu'à être le dernier coureur (ou la dernière équipe) en course. Une grosse avance, c'est bien ; une avance sûre, c'est mieux."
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
                "label": "Toi"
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
                "text": "La nuée prend le dernier"
              },
              {
                "lane": 0,
                "d": 17,
                "text": "Garde quelqu'un derrière toi"
              }
            ]
          },
          "alt": "Un toit avec trois coureurs : un rival loin devant, toi au milieu et un second rival près de l'arrière. La nuée de pigeons est en bas du toit, juste derrière le dernier.",
          "caption": "La nuée prend le dernier. Pas besoin d'être en tête, il suffit d'être devant quelqu'un."
        }
      ]
    },
    {
      "heading": "2. Lis le toit une seconde à l'avance",
      "blocks": [
        {
          "type": "p",
          "text": "La plupart des chutes viennent de ce qu'on regarde son coureur au lieu du toit devant. Regarde le prochain obstacle, pas celui sur lequel tu es."
        },
        {
          "type": "ul",
          "items": [
            "**Choisis ton couloir tôt.** Les caisses et les piles de fûts bloquent tout un couloir : sois ailleurs avant d'y arriver.",
            "**Tourne tôt.** Glisse pour l'angle dès que tu le vois venir ; la flèche passe au vert quand le virage compte. Glisser vers le virage en arrivant te décale aussi d'un couloir.",
            "**Glisse sur les verrières.** Glisser sur le verre te donne de la vitesse ; courir dessus te fait déraper.",
            "**Couloirs extérieurs pour les tyroliennes.** Sur les grands vides, la tyrolienne ne passe qu'au-dessus des couloirs de gauche et de droite."
          ]
        }
      ]
    },
    {
      "heading": "3. Garde le bouclier pour les vides",
      "blocks": [
        {
          "type": "p",
          "text": "Le Bouclier bulle encaisse un coup pour toi : une barrière, une palette, un jet de vapeur, et même une chute dans un vide, dont tu rebondis. Près de l'arrière, garde-le au lieu de le gâcher sur la première barrière, et donne celui en trop à un coéquipier en difficulté."
        },
        {
          "type": "tip",
          "text": "Quelqu'un est coincé dans une corde à linge ou une trappe ? Passe à travers lui pour le libérer. Ça rapporte des points de fair-play et, en Duos, c'est peut-être ton coéquipier."
        }
      ]
    },
    {
      "heading": "4. Poussées et contres",
      "blocks": [
        {
          "type": "p",
          "text": "Appuie sur Q (ou le bouton Pousser) à côté d'un coureur ou juste derrière lui. La poussée le décale d'un couloir, loin de toi : c'est le plus efficace quand ce couloir cache quelque chose de dangereux :"
        },
        {
          "type": "table",
          "head": [
            "Pousse-le quand…",
            "Ce qui se passe"
          ],
          "rows": [
            [
              "une barrière, une barre ou une caisse est juste devant dans le couloir où il est poussé",
              "il la percute et tombe"
            ],
            [
              "il est sur une tyrolienne",
              "il tombe dans le vide"
            ],
            [
              "rien ne gêne",
              "il vacille et ralentit"
            ],
            [
              "il appuie sur Q à temps (bouton rouge CONTRE !)",
              "c'est toi qui tombes"
            ]
          ]
        }
      ]
    },
    {
      "heading": "5. Lance sur le coureur juste devant",
      "blocks": [
        {
          "type": "p",
          "text": "Le Sac de pain et le Ballon d'eau se lancent sur quelqu'un devant toi. Le ballon trempe et ralentit la cible, et l'envoie dans un mur s'il y en a un tout près. Le pain attire les pigeons sur celui qu'il touche, idéal contre le coureur juste devant quand tu es près de l'arrière. Lancer te ralentit un peu, alors lance sur une portion dégagée. Si un anneau rouge tombe dans ton couloir, change de couloir."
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
                "label": "Toi"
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
                "text": "Lance sur celui juste devant"
              }
            ]
          },
          "alt": "Toi, en bas du toit, tu lances un sac de pain le long d'une flèche vers un rival plus haut dans le couloir de droite, debout sur des miettes.",
          "caption": "Le pain sur celui qui est devant ; un anneau rouge dans ton couloir, change de couloir."
        }
      ]
    },
    {
      "heading": "6. Duos : propulse ton coéquipier",
      "blocks": [
        {
          "type": "p",
          "text": "En Duos, tu cours en équipe de deux. Vous passez l'un à travers l'autre et tes poussées ne touchent jamais ton coéquipier. Mets-toi juste derrière lui et appuie sur Q : tu le propulses dans un grand bond en avant."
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
                "label": "Coéquipier"
              },
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "label": "Toi"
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
                "text": "Juste derrière : appuie sur Q"
              }
            ]
          },
          "alt": "Ton coéquipier juste devant toi dans le couloir du milieu, avec une longue flèche vers le haut qui montre le bond après Q.",
          "caption": "Juste derrière ton coéquipier, Q le propulse très loin."
        },
        {
          "type": "ul",
          "items": [
            "Quand la nuée est proche, propulse celui qui est le plus en arrière : ton équipe n'a besoin que d'un coureur encore debout.",
            "Restez dans le même couloir sur les lignes droites pour avoir toujours une propulsion prête.",
            "Donne les bonus (R) à celui qui en a le plus besoin."
          ]
        }
      ]
    },
    {
      "heading": "7. Entraîne-toi, puis défie tes amis",
      "blocks": [
        {
          "type": "p",
          "text": "Cours contre Hops avec 4, 6 ou 8 coureurs pour apprendre les toits, puis touche **Jouer avec des amis** et partage l'invitation. Jusqu'à 8 personnes courent dans un groupe et Hops prend les places libres. [Joue à Rooftop Scramble](/fr/jeux/rooftop-scramble/) et vois qui restera le dernier sur les toits."
        }
      ]
    }
  ],
  "faq": [
    [
      "Comment gagner à Rooftop Scramble ?",
      "En étant le dernier coureur (ou la dernière équipe) encore en course. La nuée de pigeons élimine l'arrière, donc rester loin de l'arrière, c'est ce qui fait gagner."
    ],
    [
      "Comment contrer une poussée ?",
      "Quand quelqu'un te pousse, un bouton rouge CONTRE ! apparaît. Appuie sur Q ou touche-le à temps et c'est le pousseur qui tombe."
    ],
    [
      "À quoi sert le pain ?",
      "Le Sac de pain attire les pigeons sur celui qu'il touche : ils l'entourent et le ralentissent. Ne passe pas dans tes propres miettes."
    ],
    [
      "Comment propulser son coéquipier en Duos ?",
      "Mets-toi juste derrière ton coéquipier et appuie sur Q. Au lieu de le pousser, tu le propulses dans un grand bond en avant."
    ]
  ],
  "related": [
    "how-to-play-rooftop-scramble",
    "dinosaur-game-high-score-tips",
    "ragdoll-fight-tips"
  ]
};

export default article;
