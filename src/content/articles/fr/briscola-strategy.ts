import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "comment-gagner-a-la-briscola",
  "source": "briscola-strategy",
  "game": "briscola",
  "title": "Comment gagner à la Briscola : conseils de stratégie",
  "seoTitle": "Comment gagner à la Briscola : 6 conseils | GameLake",
  "description": "Comment gagner à la Briscola : entame petit, garde tes atouts pour les As et les Trois, compte les points, aide ton partenaire et soigne les derniers plis.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Pour gagner à la Briscola, ne gaspille pas tes As, tes Trois et tes atouts sur de petits plis : utilise un petit atout pour prendre un As ou un Trois, et entame avec des cartes bon marché sans points.** Compte les As et les Trois déjà tombés, et garde les derniers atouts pour la fin. En équipe, passe des points à ton partenaire quand il est en train de gagner le pli.",
  "sections": [
    {
      "heading": "1. Entame petit",
      "blocks": [
        {
          "type": "p",
          "text": "Quand tu entames, joue une carte **sans points** et qui n’est pas un atout (2, 4, 5, 6 ou 7). Si l’adversaire la prend, il ne gagne presque rien ; s’il doit répondre à bas prix, tu gardes tes cartes fortes pour plus tard."
        }
      ]
    },
    {
      "heading": "2. Prends une grosse prise avec un petit atout",
      "blocks": [
        {
          "type": "p",
          "text": "Un pli qui contient un **As (11) ou un Trois (10)** mérite un petit atout. Un pli avec un Roi au mieux vaut rarement tes atouts."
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
          "alt": "L’As de coupes entamé est pris avec un 2 de deniers, la couleur d’atout.",
          "caption": "Un 2 d’atout rapporte 11 points : un excellent échange."
        }
      ]
    },
    {
      "heading": "3. Ne perds pas ton As pour rien",
      "blocks": [
        {
          "type": "p",
          "text": "Un As d’une couleur ordinaire ne peut être battu que par un atout : joue-le quand il reste peu d’atouts. Garde un As d’atout pour la fin : rien ne peut le battre."
        }
      ]
    },
    {
      "heading": "4. Compte les As et les Trois",
      "blocks": [
        {
          "type": "p",
          "text": "Il n’y a que **8 grosses cartes** (quatre As et quatre Trois), et elles valent **84 points sur 120**. Surveiller lesquelles sont tombées te dit ce que l’autre main peut contenir, surtout vers la fin."
        }
      ]
    },
    {
      "heading": "5. Aide ton partenaire",
      "blocks": [
        {
          "type": "p",
          "text": "À 2 contre 2, quand ton partenaire gagne déjà le pli et que tu joues en dernier, ajoute une carte **avec des points** (un As ou un Trois si tu en as un). Si c’est un adversaire qui gagne, prends le pli avec la carte la moins chère qui gagne."
        }
      ]
    },
    {
      "heading": "6. Soigne les trois derniers plis",
      "blocks": [
        {
          "type": "p",
          "text": "Quand la pioche est vide, tout est connu : ta main et les cartes jouées te disent ce que contient l’autre main. Compte les points qui restent et réfléchis deux plis à l’avance."
        },
        {
          "type": "p",
          "text": "Entraîne-toi à la [Briscola](/fr/jeux/briscola/) avec **Montre-moi**, et relis d’abord les [règles](/fr/guides/regles-briscola/) ou [comment jouer](/fr/guides/comment-jouer-a-la-briscola/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Comment gagner à la Briscola ?",
      "Entame avec des cartes bon marché, utilise de petits atouts pour prendre les As et les Trois, surveille quelles grosses cartes sont tombées et joue soigneusement les trois derniers plis."
    ],
    [
      "Quand faut-il utiliser un atout ?",
      "Quand le pli contient un As, un Trois ou plusieurs points. Évite de dépenser un atout sur un pli qui ne vaut rien."
    ],
    [
      "Quelle est la meilleure carte à entamer ?",
      "Une carte sans points qui n’est pas un atout : un 2, 4, 5, 6 ou 7."
    ],
    [
      "Comment jouer avec un partenaire ?",
      "Donne des points à ton partenaire quand il gagne le pli, et prends le pli avec ta carte gagnante la moins chère quand les adversaires sont devant."
    ],
    [
      "Peut-on compter les cartes à la Briscola ?",
      "Oui, et tu devrais : seules 8 grosses cartes (les As et les Trois) décident de la plupart des parties."
    ]
  ],
  "related": [
    "briscola-rules",
    "how-to-play-briscola"
  ]
};

export default article;
