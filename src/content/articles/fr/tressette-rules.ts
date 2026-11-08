import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regles-tressette",
  "source": "tressette-rules",
  "game": "tressette",
  "title": "Règles du Tressette : ordre des cartes, points et obligation de fournir",
  "seoTitle": "Règles du Tressette : ordre des cartes et points | GameLake",
  "description": "Les règles du Tressette : jeu italien de 40 cartes, pourquoi le Trois bat l’As, la valeur de chaque carte, l’obligation de fournir et comment gagner.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Le Tressette est un jeu de plis italien pour deux joueurs (ou quatre en équipes) avec un jeu de 40 cartes, sans atout.** Chaque joueur tient 10 cartes. La plus forte carte de la couleur demandée remporte le pli, dans l’ordre **3, 2, As, Roi, Cavalier, Valet, 7, 6, 5, 4**. **Les As valent 1 point, les 3, les 2 et les figures ⅓ chacun, et le dernier pli 1 point ; le premier camp à 21 points gagne.**",
  "sections": [
    {
      "heading": "Le jeu et l’ordre des cartes",
      "blocks": [
        {
          "type": "p",
          "text": "Le Tressette se joue avec le **jeu italien de 40 cartes** en quatre couleurs : **deniers, coupes, épées et bâtons**. Chaque couleur compte un As, les chiffres de 2 à 7 et trois figures : le **Valet, le Cavalier et le Roi**."
        },
        {
          "type": "p",
          "text": "Dans une couleur, l’ordre de force est inhabituel : le **3 est la plus forte carte, puis le 2, l’As**, le Roi, le Cavalier, le Valet et le 7, le 6, le 5 et le 4. Il n’y a **pas d’atout** : une carte d’une autre couleur ne gagne donc jamais un pli."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "la plus forte"
              },
              {
                "code": "2s"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              },
              {
                "code": "9s"
              },
              {
                "code": "8s"
              },
              {
                "code": "7s"
              },
              {
                "code": "6s"
              },
              {
                "code": "5s"
              },
              {
                "code": "4s",
                "tag": "la plus faible"
              }
            ],
            "note": "Ordre dans une couleur : 3, 2, As, Roi, Cavalier, Valet, 7, 6, 5, 4"
          },
          "alt": "Les dix épées par ordre de force : 3, 2, As, Roi, Cavalier, Valet, 7, 6, 5, 4.",
          "caption": "Le Trois est la plus forte carte de chaque couleur ; l’As n’est que troisième."
        },
        {
          "type": "p",
          "text": "Tu peux y jouer sur GameLake : [Tressette](/fr/jeux/tressette/)."
        }
      ]
    },
    {
      "heading": "La distribution",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque joueur reçoit **10 cartes**. À **deux joueurs**, les 20 cartes restantes forment la pioche. À **quatre joueurs**, on joue en équipes (2 contre 2) et tout le jeu est distribué : il n’y a donc pas de pioche du tout."
        },
        {
          "type": "p",
          "text": "Le joueur qui entame le premier pli change à chaque donne."
        }
      ]
    },
    {
      "heading": "Comment se joue un pli",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Le joueur qui entame joue la carte de son choix.",
            "Le joueur suivant joue une carte, puis le suivant, jusqu’à ce que tout le monde ait joué.",
            "La **plus forte carte de la couleur demandée** gagne le pli. Une carte d’une autre couleur ne peut jamais gagner.",
            "Le gagnant ramasse les cartes et entame le pli suivant. À deux, il **pioche aussi en premier** et l’autre joueur pioche ensuite."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "entame"
              },
              {
                "code": "10s",
                "tag": "Roi"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "le 3 gagne"
              },
              {
                "code": "7d",
                "tag": "autre couleur"
              }
            ],
            "note": "Le 3 bat l’As et le Roi ; une carte d’une autre couleur ne gagne jamais"
          },
          "alt": "Un pli : l’As d’épées est entamé, un Roi et le Trois d’épées suivent et le Trois gagne ; une carte d’une autre couleur ne gagne pas.",
          "caption": "Le Trois bat l’As et le Roi."
        }
      ]
    },
    {
      "heading": "Faut-il fournir ?",
      "blocks": [
        {
          "type": "p",
          "text": "Cela dépend de la présence d’une pioche. **Tant qu’il reste de la pioche (à deux), tu peux jouer n’importe quelle carte.** **Une fois la pioche épuisée, et toujours à quatre joueurs, tu dois fournir** si tu as une carte de la couleur demandée. Si tu n’en as pas, tu peux jouer n’importe quelle carte."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "entame"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "doit fournir"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Sans pioche, si on entame une coupe, tu dois jouer une coupe si tu en as une"
          },
          "alt": "On entame une coupe. Sans pioche, tu dois jouer une coupe si tu en as une.",
          "caption": "Sans pioche, tu dois fournir."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "entame"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "permis"
              },
              {
                "code": "9c"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Tant qu’il reste de la pioche (à deux), tu peux jouer n’importe quelle carte"
          },
          "alt": "On entame une coupe, mais tant qu’il reste de la pioche tu peux jouer n’importe quelle carte.",
          "caption": "Avec une pioche, toute carte est permise."
        }
      ]
    },
    {
      "heading": "Les points",
      "blocks": [
        {
          "type": "p",
          "text": "Les points se comptent en **tiers de point**. Chaque **As vaut 1 point** ; chaque **3, 2, Roi, Cavalier et Valet vaut ⅓** ; le 7, le 6, le 5 et le 4 ne valent rien. Le joueur qui remporte le **dernier pli** marque **1 point**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 point"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "As = 1 point ; 3, 2, Roi, Cavalier et Valet = ⅓ chacun ; 7 à 4 = 0"
          },
          "alt": "L’As d’épées qui vaut 1 point, et le 3, le 2, le Roi, le Cavalier et le Valet qui valent chacun un tiers de point.",
          "caption": "Les points sont dans les As et les plus fortes cartes."
        },
        {
          "type": "p",
          "text": "À la fin de chaque donne, chaque camp **perd sa fraction** : 10⅔ compte pour 10, par exemple. En tout, les cartes et le dernier pli font 11⅔ points, si bien qu’une donne répartit 11 points entre les camps."
        }
      ]
    },
    {
      "heading": "Comment gagner",
      "blocks": [
        {
          "type": "p",
          "text": "On joue des donnes jusqu’à ce qu’un camp atteigne **21 points**. Sur GameLake, tu peux aussi jouer une **partie courte en 11**. Si les deux camps atteignent l’objectif dans la même donne avec le même total, on rejoue une donne."
        },
        {
          "type": "p",
          "text": "Il existe des variantes : certaines tables comptent aussi la **napoletana** (l’As, le 2 et le 3 de la même couleur dans une main) comme points supplémentaires, et les tables à quatre utilisent des signaux entre partenaires (busso, striscio, volo). GameLake applique les règles standard ci-dessus, sans ces extras."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quel est l’ordre des cartes au Tressette ?",
      "3, 2, As, Roi, Cavalier, Valet, 7, 6, 5, 4. Le Trois est la plus forte carte de chaque couleur."
    ],
    [
      "Combien vaut chaque carte au Tressette ?",
      "L’As vaut 1 point ; le 3, le 2, le Roi, le Cavalier et le Valet valent ⅓ chacun ; le 7, le 6, le 5 et le 4 ne valent rien. Le dernier pli vaut 1 point."
    ],
    [
      "Y a-t-il un atout au Tressette ?",
      "Non. Seule la couleur demandée peut gagner le pli : une carte d’une autre couleur ne le remporte jamais."
    ],
    [
      "Quand faut-il fournir au Tressette ?",
      "Une fois la pioche épuisée, et toujours quand on joue à quatre. À deux, tu peux jouer n’importe quelle carte tant qu’il reste de la pioche."
    ],
    [
      "Comment gagne-t-on une partie de Tressette ?",
      "En étant le premier camp à atteindre 21 points, en autant de donnes qu’il faut (11 en partie courte). Les fractions de chaque donne sont perdues."
    ]
  ],
  "related": [
    "how-to-play-tressette",
    "tressette-strategy"
  ]
};

export default article;
