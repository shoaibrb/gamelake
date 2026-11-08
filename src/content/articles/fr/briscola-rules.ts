import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regles-briscola",
  "source": "briscola-rules",
  "game": "briscola",
  "title": "Règles de la Briscola : cartes, points et victoire",
  "seoTitle": "Règles de la Briscola : cartes et points | GameLake",
  "description": "Les règles de la Briscola : jeu italien de 40 cartes, 3 cartes chacun, l’atout, la valeur de chaque carte (As 11, Trois 10) et comment atteindre 61 points.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**La Briscola est un jeu de plis italien pour deux joueurs (ou quatre en équipes) avec un jeu de 40 cartes.** Chaque joueur tient 3 cartes et une carte est retournée pour désigner la couleur d’atout (la « briscola »). Vous jouez une carte par tour ; la plus forte carte de la couleur demandée gagne, sauf si un atout est joué. **Le gagnant ramasse les cartes, pioche en premier et entame. Les As (11 points) et les Trois (10) valent le plus, et il faut 61 points sur 120 pour gagner.**",
  "sections": [
    {
      "heading": "Le jeu italien",
      "blocks": [
        {
          "type": "p",
          "text": "La Briscola se joue avec un **jeu italien de 40 cartes** en quatre couleurs : **deniers, coupes, épées et bâtons**. Chaque couleur compte un As, les chiffres de 2 à 7 et trois figures : le **Valet (8), le Cavalier (9) et le Roi (10)**. Tu peux y jouer sur GameLake : [Briscola](/fr/jeux/briscola/)."
        }
      ]
    },
    {
      "heading": "La distribution et l’atout",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque joueur reçoit **3 cartes**. La carte suivante est retournée face visible et glissée sous la pioche : sa couleur est l’**atout (briscola)**. Cette carte reste là jusqu’à la fin et revient à celui qui pioche en dernier."
        }
      ]
    },
    {
      "heading": "Ce que valent les cartes",
      "blocks": [
        {
          "type": "p",
          "text": "Seuls cinq rangs rapportent des points. Ils totalisent **120 points** dans tout le jeu."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "pts": true
              },
              {
                "code": "3d",
                "pts": true
              },
              {
                "code": "10d",
                "pts": true
              },
              {
                "code": "9d",
                "pts": true
              },
              {
                "code": "8d",
                "pts": true
              },
              {
                "code": "7d",
                "pts": true
              }
            ],
            "note": "As 11 · Trois 10 · Roi 4 · Cavalier 3 · Valet 2 · les autres 0"
          },
          "alt": "L’As de deniers, le Trois, le Roi, le Cavalier, le Valet et le 7 de deniers avec leurs points.",
          "caption": "As 11, Trois 10, Roi 4, Cavalier 3, Valet 2, les autres 0."
        },
        {
          "type": "p",
          "text": "L’ordre de force n’est pas celui des points : **As, 3, Roi, Cavalier, Valet, 7, 6, 5, 4, 2**. Le Trois bat donc le Roi, et le 7 bat le 6."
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
            "Les autres jouent chacun la carte de leur choix : **tu n’es pas obligé de fournir**.",
            "Si personne ne joue d’atout, la **plus forte carte de la couleur demandée** gagne. Si des atouts sont joués, le **plus fort atout** gagne.",
            "Le gagnant ramasse toutes les cartes, **pioche en premier** (les autres suivent à tour de rôle) et entame le pli suivant."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "entame"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "gagne"
              }
            ],
            "trump": "7d",
            "note": "Un petit atout bat l’As d’une autre couleur"
          },
          "alt": "L’As de coupes entame et un 2 de deniers, la couleur d’atout, remporte le pli.",
          "caption": "Un atout bat n’importe quelle carte d’une autre couleur, même un As."
        }
      ]
    },
    {
      "heading": "La fin de la partie",
      "blocks": [
        {
          "type": "p",
          "text": "Quand la pioche est épuisée, plus personne ne pioche : vous jouez les trois derniers plis avec les cartes que vous avez en main. Chacun compte ensuite les points des cartes qu’il a ramassées. Avec **61 points ou plus, tu gagnes** ; 60 partout, c’est égalité. À 2 contre 2, les partenaires mettent leurs points en commun."
        },
        {
          "type": "p",
          "text": "Essaie la [Briscola contre Hops](/fr/jeux/briscola/) et appuie sur **Montre-moi**, ou lis [comment jouer à la Briscola](/fr/guides/comment-jouer-a-la-briscola/) et le [guide de stratégie](/fr/guides/comment-gagner-a-la-briscola/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien de cartes y a-t-il à la Briscola ?",
      "40 : le jeu italien avec quatre couleurs (deniers, coupes, épées, bâtons), chacune avec As, 2 à 7, Valet, Cavalier et Roi."
    ],
    [
      "Quel est l’ordre des cartes à la Briscola ?",
      "Du plus fort au plus faible : As, 3, Roi, Cavalier, Valet, 7, 6, 5, 4, 2."
    ],
    [
      "Combien de points faut-il pour gagner à la Briscola ?",
      "61 points sur 120. 60 partout, c’est égalité."
    ],
    [
      "Faut-il fournir à la Briscola ?",
      "Non. Tu peux jouer n’importe quelle carte, mais une carte d’une autre couleur qui n’est pas un atout ne remporte jamais le pli."
    ],
    [
      "Qui pioche en premier à la Briscola ?",
      "Le gagnant du pli pioche en premier, puis les autres dans l’ordre. La dernière carte de la pioche est l’atout retourné."
    ]
  ],
  "related": [
    "how-to-play-briscola",
    "briscola-strategy"
  ]
};

export default article;
