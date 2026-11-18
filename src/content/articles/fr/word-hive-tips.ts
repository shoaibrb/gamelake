import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "word-hive-tips",
  "slug": "ruche-de-mots-astuces",
  "game": "wordhive",
  "title": "Astuces pour Ruche de mots : trouver plus de mots et devenir Reine",
  "seoTitle": "Ruche de mots : astuces pour plus de mots | GameLake",
  "description": "Astuces pour les jeux de ruche de lettres : commencez par le pangramme, utilisez terminaisons, pluriels et lettres doublées, mélangez souvent.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Pour trouver plus de mots dans une ruche, **cherchez d'abord le pangramme** (c'est lui qui rapporte le plus), puis **ajoutez des terminaisons** comme -AUX, -EE ou -ER aux mots que vous avez, **doublez les lettres** (MARRE, AMARRER) et **touchez Mélanger** quand vous bloquez. Avancez **lettre par lettre** : essayez tous les mots qui commencent par chacune des sept lettres.",
  "sections": [
    {
      "heading": "Comment se joue la ruche",
      "blocks": [
        {
          "type": "p",
          "text": "Vous avez sept lettres dans une ruche. Chaque mot doit faire **4 lettres ou plus** et contenir la **lettre du milieu** ; les lettres peuvent se répéter. Les mots de 4 lettres rapportent 1 point, les plus longs 1 point par lettre, et un **pangramme** (les sept lettres) ajoute 7 points."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "AEMORUX"
          },
          "alt": "Une ruche de sept lettres : le A au centre doré et E, M, O, R, U et X autour.",
          "caption": "Chaque mot doit contenir la lettre dorée du milieu, le A."
        }
      ]
    },
    {
      "heading": "1. Trouvez d'abord le pangramme",
      "blocks": [
        {
          "type": "p",
          "text": "Le pangramme est le mot qui vaut le plus, et le trouver montre quelles combinaisons de lettres marchent. Ici, c'est **AMOUREUX**. Voir [qu'est-ce qu'un pangramme](/fr/guides/pangramme/) pour d'autres façons de le repérer."
        }
      ]
    },
    {
      "heading": "2. Formez des familles de mots",
      "blocks": [
        {
          "type": "p",
          "text": "Dès que vous avez un mot, essayez ses cousins. De **ARME** : ARMER, ARMEE. De **MARE** : MAREE. De **RAME** : RAMEAU. Seuls les vrais mots comptent, alors essayez."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "AEMORUX",
            "word": "RAMEAUX"
          },
          "alt": "La ruche avec RAMEAUX en dessous ; R, A, M, E, U, X allumées et le O éteint.",
          "caption": "RAMEAUX : 7 points, RAMEAU plus un X."
        }
      ]
    },
    {
      "heading": "3. Terminaisons et lettres doublées",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Terminaisons possibles avec vos lettres : **-AUX, -EUX, -EE, -ER, -EUR** (si ces lettres sont dans la ruche).",
            "Les **lettres doublées** sont permises : MARRE, AMARRER, AURA, MAMA.",
            "Les mots courts comptent aussi : ceux de quatre lettres s'additionnent."
          ]
        },
        {
          "type": "tip",
          "text": "Inutile de noter : dites à voix haute les paires de lettres (AM, AR, AU, MO) et ajoutez des voyelles autour."
        }
      ]
    },
    {
      "heading": "4. Avancez lettre par lettre",
      "blocks": [
        {
          "type": "p",
          "text": "Prenez chaque lettre extérieure à tour de rôle et demandez-vous « qu'est-ce qui commence par elle et contient un A ? » : **M** : MARE, MAUX, MURAUX. **R** : RAME, RAMEUR, RURAUX. **E** : EAUX, EMAUX. **O** : ORAUX. Une méthode vaut mieux qu'attendre l'inspiration."
        }
      ]
    },
    {
      "heading": "5. Mélangez et demandez un indice",
      "blocks": [
        {
          "type": "p",
          "text": "**Mélanger** déplace les lettres extérieures, et les nouveaux voisins suggèrent de nouveaux mots. Toujours bloqué ? **Apprends-moi** dans [Ruche de mots](/fr/jeux/ruche-de-mots/) donne le début et la longueur d'un mot que vous n'avez pas encore trouvé."
        },
        {
          "type": "p",
          "text": "Les rangs vont de **Nouvelle venue**, Ouvrière, Butineuse, Bâtisseuse, Faiseuse de miel, **Abeille ouvrière** (la manche compte comme finie), Héroïne de la ruche à **Reine de la ruche** (tous les mots)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Ruche de mots, c'est comme le Spelling Bee ?",
      "Ça se joue comme le Spelling Bee du New York Times (sept lettres, une lettre centrale obligatoire, des pangrammes), avec des listes de mots en français et des rangs propres à GameLake. C'est gratuit, avec une nouvelle ruche chaque jour."
    ],
    [
      "Peut-on répéter les lettres ?",
      "Oui. Chaque lettre peut servir autant de fois que vous voulez, tant que chaque mot contient la lettre du milieu."
    ],
    [
      "Pourquoi mon mot est-il refusé ?",
      "Il fait peut-être moins de 4 lettres, ne contient pas la lettre du milieu ou n'est pas dans la liste : noms propres, gros mots et mots très rares n'y sont pas."
    ],
    [
      "Combien de mots compte chaque ruche ?",
      "En général entre 20 et 50, avec au moins un pangramme."
    ]
  ],
  "related": [
    "what-is-a-pangram",
    "how-to-unscramble-words",
    "word-ladder-tips"
  ]
};

export default article;
