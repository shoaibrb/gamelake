import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "comment-jouer-au-tressette",
  "source": "how-to-play-tressette",
  "game": "tressette",
  "title": "Comment jouer au Tressette : le guide pas à pas",
  "seoTitle": "Comment jouer au Tressette : guide pas à pas | GameLake",
  "description": "Comment jouer au Tressette pas à pas : la distribution, gagner les plis, piocher, fournir, compter les points et jouer en équipes à quatre.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Pour jouer au Tressette, distribue 10 cartes à chaque joueur, entame la carte de ton choix et remporte chaque pli avec la plus forte carte de la couleur demandée.** L’ordre est 3, 2, As, Roi, Cavalier, Valet, 7, 6, 5, 4 et il n’y a pas d’atout. À deux, le gagnant pioche en premier. **Fournis une fois la pioche épuisée, gagne les As et le dernier pli, et sois le premier à 21 points.**",
  "sections": [
    {
      "heading": "1. Préparer la partie",
      "blocks": [
        {
          "type": "p",
          "text": "Prends le **jeu italien de 40 cartes** et donne **10 cartes** à chaque joueur. À deux, on pose les 20 autres cartes au milieu comme pioche ; **à quatre**, on forme deux équipes, les partenaires face à face, et on joue avec tout le jeu distribué."
        },
        {
          "type": "p",
          "text": "Choisis Facile, Moyen ou Difficile sur GameLake et lance la donne : [Tressette](/fr/jeux/tressette/)."
        }
      ]
    },
    {
      "heading": "2. Joue ton premier pli",
      "blocks": [
        {
          "type": "p",
          "text": "Le premier joueur entame la carte de son choix, puis chacun joue une carte à son tour. **La plus forte carte de la couleur demandée gagne** : un Trois bat un As, qui bat un Roi. Une carte d’une autre couleur ne peut jamais gagner le pli."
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
          "alt": "L’As d’épées est entamé, puis un Roi, le Trois d’épées et une carte d’une autre couleur. Le Trois d’épées gagne.",
          "caption": "La plus forte carte de la couleur demandée gagne."
        }
      ]
    },
    {
      "heading": "3. Pioche et continue",
      "blocks": [
        {
          "type": "p",
          "text": "À **deux joueurs**, après chaque pli, le gagnant pioche une carte en premier et l’autre joueur pioche ensuite : vous gardez donc toujours 10 cartes jusqu’à la fin de la pioche. Le gagnant entame le pli suivant."
        },
        {
          "type": "p",
          "text": "Tant qu’il reste des cartes dans la pioche, tu peux jouer **n’importe quelle** carte, même d’une autre couleur. C’est le moment de te débarrasser de tes cartes faibles et de garder les meilleures."
        }
      ]
    },
    {
      "heading": "4. Fournis quand la pioche est épuisée",
      "blocks": [
        {
          "type": "p",
          "text": "Quand la pioche est vide, tu **dois fournir** : si on entame une coupe et que tu en as une, tu dois la jouer. Si tu n’en as pas, tu peux jouer n’importe quelle carte. À quatre joueurs, il n’y a pas de pioche : cette règle s’applique donc dès le tout premier pli."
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
          "alt": "On entame une coupe et les seules réponses permises sont les coupes de ta main.",
          "caption": "Sans pioche, tu dois fournir."
        }
      ]
    },
    {
      "heading": "5. Compte les points",
      "blocks": [
        {
          "type": "p",
          "text": "Un **As vaut 1 point** ; **le 3, le 2, le Roi, le Cavalier et le Valet valent ⅓ chacun** ; le **dernier pli vaut 1 point**. À la fin de la donne, chaque camp perd sa fraction, et une donne répartit 11 points au total."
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
          "alt": "L’As qui vaut 1 point et les cinq cartes qui valent un tiers chacune.",
          "caption": "Compte en tiers, puis perds la fraction."
        },
        {
          "type": "p",
          "text": "Jouez donne après donne jusqu’à ce qu’un camp atteigne **21 points** (ou 11 en partie courte)."
        }
      ]
    },
    {
      "heading": "6. Jouer en équipes",
      "blocks": [
        {
          "type": "p",
          "text": "À quatre joueurs, ton partenaire et toi gagnez et perdez ensemble. Quand ton partenaire est en train de gagner un pli, tu peux y **ajouter une carte qui rapporte des points**. Vos points s’additionnent à la fin de la donne."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "ton partenaire entame"
              },
              {
                "code": "5c",
                "tag": "adversaire"
              },
              {
                "code": "10c",
                "ring": "lime",
                "tag": "ajoute des points"
              },
              {
                "code": "2d"
              }
            ],
            "note": "Ton partenaire gagne : mets une carte à points dans son pli"
          },
          "alt": "Ton partenaire entame l’As de coupes et gagne ; tu ajoutes le Roi de coupes à son pli.",
          "caption": "Donne des points aux plis que ton partenaire gagne."
        }
      ]
    }
  ],
  "faq": [
    [
      "Comment commence une partie de Tressette ?",
      "On distribue 10 cartes à chaque joueur du jeu italien de 40 cartes. Le premier joueur entame la carte de son choix et les autres suivent à tour de rôle ; la plus forte carte de la couleur demandée gagne le pli."
    ],
    [
      "Qui entame le pli suivant au Tressette ?",
      "Le gagnant du pli précédent. À deux, le gagnant pioche aussi en premier."
    ],
    [
      "Que se passe-t-il quand la pioche est épuisée au Tressette ?",
      "Tu dois fournir si tu le peux. Jusque-là, à deux, toute carte est permise."
    ],
    [
      "Combien de joueurs peuvent jouer au Tressette ?",
      "Deux, ou quatre en équipes (2 contre 2). Il n’y a pas de règles à trois joueurs sur GameLake."
    ],
    [
      "Combien de temps dure une partie de Tressette ?",
      "Une donne se joue en quelques minutes. Une partie en 21 points dure en général environ quatre donnes ; la partie courte en 11 en prend en général deux."
    ]
  ],
  "related": [
    "tressette-rules",
    "tressette-strategy"
  ]
};

export default article;
