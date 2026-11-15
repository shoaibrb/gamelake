import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-ragdoll-physics",
  "slug": "physique-ragdoll",
  "game": "stickragdoll",
  "title": "La physique ragdoll : ce que c'est et comment les jeux l'utilisent",
  "seoTitle": "Physique ragdoll : définition et fonctionnement | GameLake",
  "description": "La physique ragdoll fait tomber et rouler les personnages comme des poupées de chiffon. Définition, fonctionnement et histoire.",
  "answer": "La **physique ragdoll** anime les personnages avec une simulation physique au lieu d'animations faites à la main : le corps est un ensemble de **points (articulations) reliés par des bâtons (os)** et, quand il est touché, il tombe, se plie et roule comme une poupée de chiffon. On la voit dans les chutes et les K.-O. de nombreux jeux, dont le jeu de combat de stickman [Ragdoll Ruckus](/fr/jeux/jeu-de-combat-stickman/).",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Ce qu'est la physique ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "D'habitude, un personnage bouge avec des animations préparées à l'avance. Avec la physique ragdoll, l'ordinateur simule le corps comme une poupée articulée soumise à la gravité et aux collisions : chaque chute est différente, les bras ballottent, les jambes se plient et le corps glisse au sol selon la façon dont il a été touché. D'abord utilisée pour les K.-O., elle sert aujourd'hui aux trébuchements, aux projections et à des jeux entiers basés sur des corps tout mous."
        }
      ]
    },
    {
      "heading": "2. Comment ça marche : des points et des bâtons",
      "blocks": [
        {
          "type": "p",
          "text": "Un ragdoll simple est un squelette de points reliés par des bâtons de longueur fixe. À chaque étape du jeu :"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Kuro",
                "b": null,
                "steps": [
                  {
                    "s": 0.2
                  }
                ],
                "skeleton": true,
                "tag": "1",
                "label": "Le squelette"
              },
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  },
                  {
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3,
                    "ghost": true
                  },
                  {
                    "s": 0.15,
                    "ghost": true
                  },
                  {
                    "s": 0.15
                  }
                ],
                "tag": "2",
                "label": "Ragdoll en projection"
              }
            ]
          },
          "alt": "Deux images de Ragdoll Ruckus. 1 : Kuro avec son squelette dessiné par-dessus en vert citron : 11 articulations (tête, cou, hanche, coudes, mains, genoux, pieds) reliées par 10 bâtons. 2 : Juno projette Ronin, et des traînées montrent son corps qui roule mollement en l'air.",
          "caption": "Les combattants de Ragdoll Ruckus, ce sont 11 points et 10 bâtons ; projetés ou K.-O., ils passent en ragdoll complet."
        },
        {
          "type": "ol",
          "items": [
            "**Déplacer chaque point.** Chaque point garde sa vitesse et la gravité le tire vers le bas (c'est l'intégration de Verlet).",
            "**Corriger les bâtons.** Les points trop écartés ou trop proches sont remis à la bonne distance, plusieurs fois de suite, pour que le corps tienne.",
            "**Toucher le décor.** Les points entrés dans le sol ou un mur sont repoussés dehors, avec un peu de frottement.",
            "**Dessiner.** La silhouette du personnage est dessinée autour des points."
          ]
        }
      ]
    },
    {
      "heading": "3. Un peu d'histoire",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Année",
            "Étape"
          ],
          "rows": [
            [
              "1998",
              "Jurassic Park: Trespasser est souvent cité comme le premier jeu avec une physique ragdoll"
            ],
            [
              "2000",
              "Hitman: Codename 47 utilise des points et des bâtons avec l'intégration de Verlet"
            ],
            [
              "2001",
              "Thomas Jakobsen explique la technique dans sa conférence « Advanced Character Physics »"
            ],
            [
              "Années 2000",
              "Les moteurs physiques font du ragdoll la norme pour les K.-O. des jeux d'action"
            ],
            [
              "2008",
              "Animation et physique se mêlent : les personnages essaient d'amortir leur chute (« ragdolls actifs »)"
            ],
            [
              "Aujourd'hui",
              "Des jeux entiers reposent sur des ragdolls mous et drôles, du combat de stickmen aux jeux d'ambiance"
            ]
          ]
        }
      ]
    },
    {
      "heading": "4. Les ragdolls dans Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "[Ragdoll Ruckus](/fr/jeux/jeu-de-combat-stickman/) mélange les deux types de mouvement :"
        },
        {
          "type": "ul",
          "items": [
            "**Les coups sont posés.** Mains et pieds sont placés pour chaque coup de poing ou de pied, genoux et coudes sont calculés automatiquement : les attaques sont rapides et lisibles.",
            "**Les impacts sont physiques.** Reculs, rebonds sur les murs et projections poussent les points : aucune chute ne se ressemble.",
            "**K.-O. et projections sont en ragdoll complet.** Les 11 points et 10 bâtons sont simulés 120 fois par seconde, avec cinq passes par étape, jusqu'à ce que le corps s'immobilise."
          ]
        }
      ]
    },
    {
      "heading": "5. Pourquoi les ragdolls sont si drôles",
      "blocks": [
        {
          "type": "p",
          "text": "Les ragdolls sont imprévisibles : un même coup peut faire faire la roue à un corps ou le plier en deux. Cette surprise, plus un recul exagéré, explique le succès des jeux de stickman ragdoll. Essayez vous-même : projetez quelqu'un contre un mur dans [Ragdoll Ruckus](/fr/jeux/jeu-de-combat-stickman/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Que veut dire ragdoll dans les jeux vidéo ?",
      "Un ragdoll est un personnage dont le corps est animé par une simulation physique au lieu d'une animation : il devient mou et roule comme une poupée de chiffon quand il tombe ou est mis K.-O."
    ],
    [
      "Quel a été le premier jeu avec une physique ragdoll ?",
      "Les ragdolls sont arrivés à la fin des années 1990 : une aventure à dinosaures de 1998 est souvent citée comme la première, et un jeu d'infiltration de 2000 a popularisé la méthode des points et des bâtons. Les deux figurent dans le tableau d'histoire."
    ],
    [
      "Qu'est-ce qu'un ragdoll actif ?",
      "Un ragdoll toujours piloté par la physique mais qui essaie aussi de bouger tout seul, par exemple garder l'équilibre ou tendre les bras en tombant."
    ],
    [
      "Ragdoll Ruckus est-il gratuit ?",
      "Oui. Jouez gratuitement dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-a-parry",
    "what-is-drifting"
  ]
};

export default article;
