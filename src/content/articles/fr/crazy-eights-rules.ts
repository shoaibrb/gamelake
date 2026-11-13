import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "crazy-eights-rules",
  "slug": "regles-8-americain",
  "game": "crazyeights",
  "title": "Règles du 8 américain : comment jouer (et gagner)",
  "seoTitle": "Règles du 8 américain : comment jouer | GameLake",
  "description": "Règles du 8 américain : la donne, même couleur ou valeur, les 8 jokers, la pioche, l'annonce de la dernière carte, les points et les cartes action.",
  "published": "2026-11-13",
  "updated": "2026-11-13",
  "answer": "Au **8 américain**, chaque joueur reçoit 7 cartes (souvent 5 à plus de deux). À votre tour, vous posez une carte **de la même couleur ou de la même valeur que celle du dessus de la défausse**. **Les 8 sont des jokers** : posez-les sur n'importe quoi et annoncez la couleur suivante. Si vous ne pouvez pas jouer, **piochez une carte**. Le premier à vider sa main gagne et marque les cartes restées chez les autres.",
  "sections": [
    {
      "heading": "1. Le matériel et la donne",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Joueurs :** de 2 à 7, avec un jeu de 52 cartes (deux jeux pour les grandes tablées).",
            "**La donne :** 7 cartes chacun à deux ; à trois ou plus, on en donne souvent 5. Sur GameLake, tout le monde en reçoit 7.",
            "**Le départ :** le reste du paquet forme la pioche, face cachée, et sa première carte est retournée pour commencer la défausse. Si c'est un 8, beaucoup la remettent dans la pioche et en retournent une autre."
          ]
        }
      ]
    },
    {
      "heading": "2. Le déroulement d'un tour",
      "blocks": [
        {
          "type": "p",
          "text": "On joue chacun son tour autour de la table. À votre tour, posez **une** carte sur la défausse qui correspond à celle du dessus **par la couleur ou par la valeur** : sur un 9♣, n'importe quel trèfle ou n'importe quel 9."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "9♣"
              }
            ],
            "columns": [
              {
                "up": [
                  "9♥"
                ]
              },
              {
                "up": [
                  "4♣"
                ]
              },
              {
                "up": [
                  "K♦"
                ]
              },
              {
                "up": [
                  "8♠"
                ]
              },
              {
                "up": [
                  "2♥"
                ]
              }
            ],
            "ring": [
              "c0",
              "c1",
              "c3"
            ],
            "warn": [
              "c2",
              "c4"
            ],
            "note": "Sur un 9♣ : le 9♥, le 4♣ et le 8 joker"
          },
          "alt": "Une main de cinq cartes sous une défausse montrant le neuf de trèfle. Le neuf de cœur, le quatre de trèfle et le huit de pique sont entourés en vert citron ; le roi de carreau et le deux de cœur en orange.",
          "caption": "Le 9♥ suit la valeur, le 4♣ la couleur et le 8 passe partout. Le R♦ et le 2♥ ne peuvent pas être posés."
        },
        {
          "type": "ul",
          "items": [
            "**Les 8 sont des jokers.** Posez un 8 sur n'importe quelle carte et annoncez la couleur suivante. Le joueur suivant doit suivre cette couleur (ou poser un autre 8).",
            "**Rien à jouer ?** Piochez. Dans la version GameLake, vous piochez une carte ; si elle convient, vous pouvez la poser aussitôt, sinon votre tour s'arrête. (Dans certaines familles, on pioche jusqu'à trouver une carte jouable.)",
            "**La pioche est vide ?** Mélangez la défausse, sauf sa carte du dessus, pour en refaire une."
          ]
        }
      ]
    },
    {
      "heading": "3. Annoncer sa dernière carte",
      "blocks": [
        {
          "type": "p",
          "text": "En posant votre avant-dernière carte, prévenez la table : **« Dernière ! »** Si on vous prend sans l'avoir dit, vous piochez une pénalité, en général deux cartes. Dans le jeu, touchez le bouton **Dernière !** avant de jouer."
        }
      ]
    },
    {
      "heading": "4. Gagner et compter les points",
      "blocks": [
        {
          "type": "p",
          "text": "Le premier sans cartes gagne la manche. Pour une partie plus longue, le gagnant compte les cartes restées chez les autres, et le premier à un total convenu (souvent 100 à deux) l'emporte :"
        },
        {
          "type": "table",
          "head": [
            "Carte",
            "Points"
          ],
          "rows": [
            [
              "Chaque 8",
              "50"
            ],
            [
              "R, D, V",
              "10"
            ],
            [
              "As",
              "1"
            ],
            [
              "Du 2 au 10",
              "Leur valeur"
            ]
          ],
          "caption": "Le décompte habituel du 8 américain pour les cartes restées en main."
        }
      ]
    },
    {
      "heading": "5. Le 8 américain avec cartes action",
      "blocks": [
        {
          "type": "p",
          "text": "Beaucoup jouent avec des pouvoirs sur certaines cartes, la même idée que les jeux de cartes colorées du commerce. Sur GameLake, ce sont les règles **Action** :"
        },
        {
          "type": "table",
          "head": [
            "Carte",
            "Effet"
          ],
          "rows": [
            [
              "8",
              "Joker : change la couleur"
            ],
            [
              "2",
              "Le suivant pioche 2, sauf s'il répond par un autre 2 (alors le suivant pioche 4, et ainsi de suite)"
            ],
            [
              "D",
              "Saut : le suivant passe son tour"
            ],
            [
              "As",
              "Changement de sens"
            ]
          ],
          "caption": "Les règles Action du 8 américain de GameLake."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "2♣"
              }
            ],
            "columns": [
              {
                "up": [
                  "2♥"
                ]
              },
              {
                "up": [
                  "7♣"
                ]
              },
              {
                "up": [
                  "Q♣"
                ]
              }
            ],
            "ring": [
              "c0"
            ],
            "arrows": [
              [
                "c0",
                "t1"
              ]
            ],
            "note": "Répondez au 2♣ avec votre 2♥"
          },
          "alt": "Un deux de trèfle sur la défausse et une main de trois cartes. Une flèche va du deux de cœur, entouré en vert citron, vers la défausse.",
          "caption": "Quelqu'un a posé un 2 : répondez avec votre 2, la pénalité grossit et passe au suivant."
        },
        {
          "type": "p",
          "text": "Proches cousins : le **Mau Mau** allemand et le **Makao** polonais. Vous pouvez choisir leurs règles sous la table du [8 américain](/fr/jeux/8-americain/)."
        }
      ]
    },
    {
      "heading": "6. Astuces pour gagner au 8 américain",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Gardez votre 8.** C'est votre porte de sortie quand rien ne va, et la dernière carte idéale. Ne le gaspillez pas trop tôt.",
            "**Passez à votre couleur la plus longue.** Après un 8, demandez la couleur dont vous avez le plus de cartes.",
            "**Observez qui pioche.** Celui qui pioche sur un trèfle n'a sans doute plus de trèfle : changez pour trèfle quand c'est à lui.",
            "**Débarrassez-vous d'abord des fortes.** Si un autre finit, les figures et les 8 coûtent le plus.",
            "**Gardez un 2 en règles Action.** Il transforme le +2 qui vous arrive en problème pour le suivant."
          ]
        },
        {
          "type": "p",
          "text": "Entraînez-vous contre Hops : [jouez au 8 américain](/fr/jeux/8-americain/) gratuitement en Facile, Moyen ou Difficile, touchez **Apprends-moi** pour un conseil à chaque coup, ou invitez jusqu'à trois amis en ligne."
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien de cartes distribue-t-on au 8 américain ?",
      "Sept chacun à deux joueurs. À trois ou plus, on en donne souvent cinq ; GameLake en donne sept aux quatre joueurs."
    ],
    [
      "Peut-on poser un 8 sur un 8 ?",
      "Oui. Le 8 est un joker et se pose sur n'importe quelle carte, même un autre 8, et vous annoncez de nouveau la couleur."
    ],
    [
      "Que se passe-t-il si on ne peut pas jouer ?",
      "Vous piochez une carte. Dans la version GameLake, vous en piochez une et pouvez la poser si elle convient ; certaines familles piochent jusqu'à pouvoir jouer."
    ],
    [
      "Peut-on finir sur un 8 ?",
      "Oui. Votre dernière carte peut être n'importe quelle carte jouable, y compris un 8."
    ],
    [
      "Le 8 américain, c'est comme le Uno ?",
      "Le Uno est un jeu de marque inspiré du 8 américain, avec ses propres cartes spéciales. Le 8 américain se joue avec un jeu classique ; les règles Action ajoutent +2, sauts et changements de sens dans le même esprit."
    ],
    [
      "Comment gagner au 8 américain ?",
      "En posant toutes ses cartes le premier. Gardez le 8 pour la fin, passez à votre couleur la plus longue et lâchez tôt les cartes fortes."
    ]
  ],
  "related": [
    "mau-mau-rules",
    "makao-rules",
    "hearts-strategy"
  ]
};

export default article;
