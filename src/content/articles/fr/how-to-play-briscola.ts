import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "comment-jouer-a-la-briscola",
  "source": "how-to-play-briscola",
  "game": "briscola",
  "title": "Comment jouer à la Briscola : distribution et premières mains",
  "seoTitle": "Comment jouer à la Briscola : premières mains | GameLake",
  "description": "Comment jouer à la Briscola pas à pas : combien de cartes tu reçois, le rôle de l’atout, quoi jouer en premier et comment jouer en ligne ou en équipe.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**À la Briscola, tu reçois 3 cartes d’un jeu de 40 cartes et tu joues une carte par tour.** Une carte est retournée pour désigner la couleur d’atout. La plus forte carte de la couleur demandée remporte le pli, sauf si quelqu’un joue un atout. Le gagnant ramasse les deux cartes, pioche en premier et entame. **Ramasse 61 points sur 120 pour gagner** : l’As vaut 11 et le Trois 10.",
  "sections": [
    {
      "heading": "Combien de cartes reçoit-on ?",
      "blocks": [
        {
          "type": "p",
          "text": "**3 chacun**, avec un jeu italien de 40 cartes. Après chaque pli, le gagnant pioche en premier, puis les autres : tu reviens donc toujours à 3 cartes jusqu’à ce que la pioche soit vide. À 4 joueurs, vous jouez 2 contre 2 et ton partenaire est assis en face de toi."
        }
      ]
    },
    {
      "heading": "Tes premières mains",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Regarde la carte retournée : sa couleur est l’**atout**.",
            "Si tu **entames**, joue une petite carte sans points et garde tes atouts.",
            "Si tu **réponds**, demande-toi : y a-t-il quelque chose à prendre ? Un As ou un Trois sur la table mérite un petit atout.",
            "Si ça ne vaut rien, **laisse filer** avec ta carte la moins chère."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "ring": "lime"
              },
              {
                "code": "4b"
              },
              {
                "code": "7s"
              }
            ],
            "trump": "5c",
            "note": "Ta main : entame le petit 4, garde l’As"
          },
          "alt": "Une main composée de l’As de deniers, d’un 4 de bâtons et d’un 7 d’épées, avec le 5 de coupes comme atout.",
          "caption": "Entame le petit 4 : l’As attend un meilleur moment."
        }
      ]
    },
    {
      "heading": "Qui remporte le pli",
      "blocks": [
        {
          "type": "p",
          "text": "Les deux cartes sont jouées, puis comparées : la **plus forte carte de la couleur demandée** gagne, mais un **atout bat toujours** les autres couleurs. Si tu n’as pas de carte de la couleur demandée, tu peux jouer ce que tu veux : un atout pour gagner, ou une carte sans valeur pour perdre à peu de frais."
        }
      ]
    },
    {
      "heading": "Compter les points",
      "blocks": [
        {
          "type": "p",
          "text": "À la fin, compte ce que contient ta pile : **As 11, Trois 10, Roi 4, Cavalier 3, Valet 2**. 61 points, c’est la victoire. Dans la [Briscola sur GameLake](/fr/jeux/briscola/), les points que tu as ramassés sont toujours affichés."
        }
      ]
    },
    {
      "heading": "Jouer à la Briscola en ligne",
      "blocks": [
        {
          "type": "p",
          "text": "Dans la [Briscola sur GameLake](/fr/jeux/briscola/), tu peux jouer contre Hops en Facile, Moyen ou Difficile, ou ouvrir une **table en ligne** pour un ami (2 joueurs) ou pour 4 en équipes : partage le lien d’invitation et Hops occupe les places vides. Touche une carte pour la jouer, et appuie sur **Montre-moi** pour voir la meilleure carte et pourquoi. Consulte les [règles](/fr/guides/regles-briscola/) pour les détails."
        }
      ]
    },
    {
      "heading": "Erreurs courantes",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Entamer un As ou un Trois trop tôt, alors qu’un atout peut le prendre.",
            "Dépenser un atout sur un pli qui ne vaut rien.",
            "Oublier quels atouts sont déjà tombés."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien de cartes distribue-t-on à la Briscola ?",
      "3 à chaque joueur, avec un jeu de 40 cartes. La carte suivante est retournée sous la pioche et sert d’atout."
    ],
    [
      "Qui commence à la Briscola ?",
      "Normalement, le joueur à gauche du donneur. Contre Hops, c’est toi qui commences ; ensuite, le gagnant de chaque pli entame."
    ],
    [
      "Puis-je jouer gratuitement à la Briscola en ligne ?",
      "Oui. Tu peux jouer à la Briscola sur GameLake contre Hops ou à une table en ligne avec un ami."
    ],
    [
      "Combien de personnes peuvent jouer à la Briscola ?",
      "Deux joueurs, ou quatre en deux équipes de deux."
    ],
    [
      "Que se passe-t-il quand la pioche est vide ?",
      "Plus personne ne pioche et vous jouez les trois derniers plis. Le dernier joueur à piocher prend la carte d’atout retournée."
    ]
  ],
  "related": [
    "briscola-rules",
    "briscola-strategy"
  ]
};

export default article;
