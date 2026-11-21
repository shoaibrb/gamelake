import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-word-ladder",
  slug: "comment-jouer-echelle-de-mots",
  game: "wordladder",
  title: "Comment jouer à l'échelle de mots : règles, par et un peu d'histoire",
  seoTitle: "Comment jouer à l'échelle de mots : règles | GameLake",
  description:
    "Comment jouer à l'échelle de mots : changez une lettre à la fois, formez un vrai mot à chaque étape et atteignez l'arrivée. Règles, par et histoire.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Dans une échelle de mots, vous transformez un mot de départ en mot d'arrivée en **changeant une lettre à la fois**, et **chaque étape doit être un vrai mot**. LOUP devient CHAT en quatre étapes : LOUP, COUP, COUT, CHUT, CHAT. Le plus petit nombre d'étapes possible s'appelle le **par** ; sur GameLake, arriver dans le par rapporte trois étoiles.",
  sections: [
    {
      heading: "Les règles",
      blocks: [
        {
          type: "p",
          text: "Une échelle de mots vous donne deux mots de même longueur : un **mot de départ** et un **mot d'arrivée**. Votre but est de construire une chaîne de mots entre les deux. Les règles tiennent en quelques lignes :",
        },
        {
          type: "ol",
          items: [
            "Changez **exactement une lettre** à chaque étape.",
            "Les autres lettres restent à leur place : on n'en ajoute pas, on n'en retire pas et on ne les déplace pas.",
            "Chaque mot de la chaîne doit être un **vrai mot**. Les noms propres et les abréviations ne comptent pas.",
            "Continuez jusqu'au mot d'arrivée.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["LOUP", "COUP", "COUT", "CHUT", "CHAT"],
            focus: ["1,0", "2,3", "3,1", "4,2"],
            found: [["0,0", "0,3"], ["4,0", "4,3"]],
          },
          alt: "Une échelle de mots lue de haut en bas : LOUP, COUP, COUT, CHUT, CHAT. Le mot de départ LOUP et le mot d'arrivée CHAT sont surlignés, et dans chaque ligne la seule lettre changée est entourée en doré.",
          caption: "De LOUP à CHAT en quatre étapes. Chaque cercle marque la seule lettre changée par rapport au mot du dessus.",
        },
        {
          type: "p",
          text: "LOUP et CHAT diffèrent par leurs quatre lettres, donc quatre étapes est le minimum, et ici chaque lettre change exactement une fois. Beaucoup d'échelles sont moins nettes : parfois une lettre doit changer deux fois, ce qui coûte une étape de plus. Nos [astuces pour l'échelle de mots](/fr/guides/astuces-echelle-de-mots/) expliquent comment repérer ces détours.",
        },
      ],
    },
    {
      heading: "Comment se joue une étape sur GameLake",
      blocks: [
        {
          type: "p",
          text: "Dans [Échelle de mots](/fr/jeux/echelle-de-mots/), le mot de départ est en bas de l'échelle et l'arrivée vous attend tout en haut. Vous montez d'un barreau par étape :",
        },
        {
          type: "ul",
          items: [
            "**Touchez une lettre** de votre mot, puis **touchez sa nouvelle lettre** sur le clavier. Si le nouveau mot existe, il devient aussitôt le barreau suivant.",
            "Ou **tapez un mot entier** et appuyez sur **Entrée**. Sur ordinateur, vous pouvez utiliser votre propre clavier.",
            "Une étape qui enfreint les règles tremble et est refusée, avec la raison : le mot n'est pas dans la liste, vous avez changé plus d'une lettre ou c'est le même mot.",
            "**Annuler** retire la dernière étape quand vous voulez, autant de fois que vous voulez.",
            "La lettre que vous venez de changer s'allume en doré, et les lettres déjà identiques à l'arrivée portent une petite marque dessous : vous voyez ce qu'il reste à changer.",
          ],
        },
        {
          type: "p",
          text: "Hops la tortue suit chaque étape. Il vous encourage quand un mot vous rapproche de l'arrivée, parle de **pas de côté** quand c'est un vrai mot qui ne vous rapproche pas, et vous prévient quand une étape vous **éloigne**. Ces commentaires font une bonne boussole sur les longues échelles.",
        },
      ],
    },
    {
      heading: "Le par et les étoiles",
      blocks: [
        {
          type: "p",
          text: "Chaque échelle a un **par** : le plus petit nombre d'étapes entre le mot de départ et l'arrivée. Le jeu le calcule sur toute sa liste de mots, et chaque échelle est vérifiée pour que le par soit atteignable avec des mots courants. Vos étoiles dépendent de votre écart au par :",
        },
        {
          type: "table",
          head: ["Votre échelle", "Étoiles"],
          rows: [
            ["Arrivée dans le par", "3 étoiles"],
            ["Une ou deux étapes au-dessus du par", "2 étoiles"],
            ["Trois étapes ou plus au-dessus du par", "1 étoile"],
            ["Chaque **Montrer une étape** utilisé", "1 étoile de moins (jamais moins de 1)"],
          ],
          caption: "Comment Échelle de mots distribue les étoiles.",
        },
        {
          type: "p",
          text: "Le score récompense aussi les échelles courtes et rapides, avec plus de points aux niveaux difficiles. Une étape montrée fait baisser le score, alors mieux vaut réfléchir avant d'en demander une.",
        },
      ],
    },
    {
      heading: "Facile, Moyen et Difficile",
      blocks: [
        {
          type: "p",
          text: "Les trois niveaux d'entraînement se distinguent par la longueur des mots. Les mots plus longs ont moins de voisins (des mots à une lettre près), donc leurs échelles sont plus longues et demandent plus d'anticipation.",
        },
        {
          type: "table",
          head: ["Niveau", "Longueur", "Par"],
          rows: [
            ["Facile", "3 lettres (MER, JEU)", "3 ou 4 étapes"],
            ["Moyen", "4 lettres (LOUP, CHAT)", "4 ou 5 étapes"],
            ["Difficile", "5 lettres (POMME, TARTE)", "de 5 à 7 étapes"],
          ],
          caption: "Chaque nouvelle partie donne une nouvelle échelle au niveau choisi.",
        },
        {
          type: "p",
          text: "La liste accepte les formes courantes des mots, comme les pluriels et les verbes conjugués (MOTS, VEUT, PARTE), mais pas les noms propres ni les abréviations. Les accents ne comptent pas : POÈME s'écrit POEME et COÛT s'écrit COUT. Pour vous échauffer sur papier, essayez nos [exemples d'échelles de mots avec solutions](/fr/guides/exemples-echelle-de-mots/), classés dans les mêmes trois niveaux.",
        },
      ],
    },
    {
      heading: "L'échelle du jour et les courses en ligne",
      blocks: [
        {
          type: "ul",
          items: [
            "**Du jour** : une échelle de 4 lettres par jour, la même pour tous ceux qui jouent en français. Une nouvelle arrive chaque jour, et une échelle ne revient qu'une fois toutes les autres jouées.",
            "**Course** : choisissez Course, puis **Partie rapide** pour affronter la prochaine personne qui cherche un adversaire, ou **Jouer avec un ami** pour envoyer un lien ou un code. Après un court compte à rebours, vous recevez la même échelle de 4 lettres, une barre montre où en est chacun, et le premier arrivé gagne.",
          ],
        },
        {
          type: "tip",
          text: "En course, il n'y a ni Apprends-moi ni Montrer une étape, mais Annuler fonctionne. La vitesse compte plus que le par : un pas de côté rapide peut battre une longue réflexion.",
        },
      ],
    },
    {
      heading: "Apprends-moi et Montrer une étape",
      blocks: [
        {
          type: "p",
          text: "Bloqué ? Il existe deux sortes d'aide, qui ne marchent pas de la même façon :",
        },
        {
          type: "ul",
          items: [
            "**Apprends-moi** fait dire à Hops le mot suivant d'un plus court chemin, avec l'explication, par exemple \"Remplacez le G de GARE par P : PARE. Ensuite, encore 2 jusqu'à PORT.\" La lettre à changer et sa touche s'allument, et c'est vous qui jouez. Cela ne coûte rien.",
            "**Montrer une étape** joue le barreau suivant à votre place, mais coûte une étoile et quelques points.",
          ],
        },
        {
          type: "p",
          text: "Apprends-moi est le meilleur choix pour progresser : il montre l'idée derrière le coup, pas seulement la réponse. Quand Hops désigne une lettre, demandez-vous pourquoi celle-là, et vous verrez bientôt ces coups tout seul.",
        },
      ],
    },
    {
      heading: "Un peu d'histoire : les Doublets de Lewis Carroll",
      blocks: [
        {
          type: "p",
          text: "L'échelle de mots a été inventée par **Lewis Carroll**, l'auteur d'Alice au pays des merveilles. Il racontait l'avoir imaginée à Noël 1877 pour deux jeunes amies qui s'ennuyaient, et à partir du **29 mars 1879** il a publié ses énigmes dans le magazine Vanity Fair sous le nom de **Doublets**. Un petit livre a suivi la même année.",
        },
        {
          type: "p",
          text: "Carroll appelait **doublet** la paire de mots donnés, **links** (maillons) les mots intermédiaires et **chain** (chaîne) l'ensemble. Son premier exemple, en anglais, transformait HEAD (tête) en TAIL (queue) :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["HEAD", "HEAL", "TEAL", "TELL", "TALL", "TAIL"],
            focus: ["1,3", "2,0", "3,2", "4,1", "5,2"],
            found: [["0,0", "0,3"], ["5,0", "5,3"]],
          },
          alt: "La chaîne anglaise de Lewis Carroll lue de haut en bas : HEAD, HEAL, TEAL, TELL, TALL, TAIL, avec la lettre changée entourée dans chaque ligne. La troisième lettre est entourée deux fois, dans TELL et dans TAIL.",
          caption: "HEAD à TAIL en cinq étapes. La troisième lettre change deux fois (de A à L, puis de L à I), d'où cinq étapes et non quatre.",
        },
        {
          type: "p",
          text: "Le jeu a eu bien des noms en anglais depuis : laddergrams, word links, word chains et **word golf**, le nom employé par le romancier Vladimir Nabokov dans Feu pâle (1962), bien trouvé pour un jeu où l'on compte ses coups face à un par. L'informaticien Donald Knuth a ensuite étudié les échelles sur 5 757 mots anglais courants de cinq lettres et découvert que certains, comme ALOOF, ne se relient à aucun autre.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment joue-t-on à l'échelle de mots ?",
      "Changez une lettre à la fois pour transformer le mot de départ en mot d'arrivée. Chaque mot intermédiaire doit exister et les lettres restent à leur place. De LOUP à CHAT : LOUP, COUP, COUT, CHUT, CHAT.",
    ],
    [
      "Que veut dire le par dans une échelle de mots ?",
      "Le par est le plus petit nombre d'étapes pour résoudre l'échelle. Sur GameLake, arriver dans le par donne trois étoiles, une ou deux étapes de plus en donnent deux, et au-delà une seule.",
    ],
    [
      "Qui a inventé l'échelle de mots ?",
      "Lewis Carroll, qui l'a publiée sous le nom de \"Doublets\" dans le magazine Vanity Fair en 1879. Sa première énigme transformait HEAD (tête) en TAIL (queue).",
    ],
    [
      "Peut-on ajouter ou retirer des lettres dans une échelle de mots ?",
      "Non. Tous les mots de l'échelle ont la même longueur que le mot de départ, et à chaque étape on remplace une seule lettre.",
    ],
    [
      "Existe-t-il une échelle de mots du jour ?",
      "Oui. Échelle de mots sur GameLake propose chaque jour une nouvelle échelle du jour de 4 lettres, la même pour tous ceux qui jouent en français.",
    ],
  ],
  related: ["word-ladder-examples", "word-ladder-tips", "how-to-unscramble-words", "best-starting-words"],
};

export default article;
