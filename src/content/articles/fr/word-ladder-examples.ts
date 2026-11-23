import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-examples",
  slug: "exemples-echelle-de-mots",
  game: "wordladder",
  title: "Exemples d'échelles de mots : 14 énigmes avec solutions",
  seoTitle: "Échelle de mots : 14 exemples avec solutions | GameLake",
  description:
    "14 échelles de mots avec solutions sur trois niveaux : 3 lettres pour les enfants, puis 4 et 5 lettres. À imprimer, avec toutes les solutions vérifiées.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Voici **14 échelles de mots avec solutions**, sur trois niveaux : des échelles de 3 lettres pour les enfants et les débutants, des échelles de 4 lettres et, plus difficiles, de 5 lettres. Pour chacune, changez une lettre à la fois pour aller du mot de départ au mot d'arrivée, en formant un vrai mot à chaque étape. Le nombre d'étapes indiqué est le minimum possible, et **les solutions sont en bas de la page**.",
  sections: [
    {
      heading: "Comment résoudre ces énigmes",
      blocks: [
        {
          type: "p",
          text: "Chaque énigme vous donne un **mot de départ**, un **mot d'arrivée** et le nombre d'étapes de la solution la plus courte. Changez exactement une lettre par étape, laissez les autres à leur place et vérifiez que chaque mot existe. Les accents ne comptent pas : RÔLE s'écrit ROLE. Voici un exemple résolu qui ne fait pas partie des énigmes :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["BUS", "VUS", "VOS", "VOL"],
            focus: ["1,0", "2,1", "3,2"],
            found: [["0,0", "0,2"], ["3,0", "3,2"]],
          },
          alt: "Une échelle de 3 lettres lue de haut en bas : BUS, VUS, VOS, VOL. BUS et VOL sont surlignés, et la lettre changée dans chaque ligne est entourée en doré.",
          caption: "De BUS à VOL en trois étapes : changez le B, puis le U, puis le S.",
        },
        {
          type: "tip",
          text: "Avant de commencer, comparez les deux mots lettre par lettre. Si trois lettres diffèrent, il faut au moins trois étapes. Si l'énigme en demande plus, une lettre devra changer deux fois.",
        },
      ],
    },
    {
      heading: "Niveau 1 : échelles de 3 lettres (idéales pour les enfants)",
      blocks: [
        {
          type: "p",
          text: "Des mots courts et familiers font de ces échelles un bon début pour les enfants et les débutants. Dites chaque nouveau mot à voix haute : on entend mieux s'il existe.",
        },
        {
          type: "table",
          head: ["N°", "Départ", "Arrivée", "Étapes"],
          rows: [
            ["1", "MER", "JEU", "3"],
            ["2", "MOT", "NEZ", "3"],
            ["3", "BON", "FOI", "3"],
            ["4", "SOL", "NOM", "3"],
            ["5", "EAU", "FEU", "4"],
          ],
          caption: "Niveau 1 : changez une lettre à chaque étape. Solutions en bas.",
        },
      ],
    },
    {
      heading: "Niveau 2 : échelles de 4 lettres",
      blocks: [
        {
          type: "p",
          text: "Avec quatre lettres, il y a plus de mots parmi lesquels choisir, mais aussi plus de façons de se perdre. Surveillez le changement de voyelle : c'est souvent l'étape la plus longue à trouver.",
        },
        {
          type: "table",
          head: ["N°", "Départ", "Arrivée", "Étapes"],
          rows: [
            ["6", "RIRE", "FILM", "4"],
            ["7", "YEUX", "DENT", "4"],
            ["8", "RUSE", "JOIE", "4"],
            ["9", "PEUR", "HAUT", "4"],
            ["10", "ROLE", "NOIR", "4"],
          ],
          caption: "Niveau 2 : des mots de quatre lettres. Plusieurs demandent un détour, où une lettre change deux fois.",
        },
      ],
    },
    {
      heading: "Niveau 3 : échelles de 5 lettres",
      blocks: [
        {
          type: "p",
          text: "Les mots de cinq lettres ont beaucoup moins de voisins : ces échelles sont plus longues et il faut prévoir plusieurs étapes à l'avance. Partir de l'arrivée et remonter aide beaucoup ici.",
        },
        {
          type: "table",
          head: ["N°", "Départ", "Arrivée", "Étapes"],
          rows: [
            ["11", "POMME", "TARTE", "5"],
            ["12", "HOMME", "ROUGE", "5"],
            ["13", "MILLE", "ONCLE", "5"],
            ["14", "TOILE", "TIGRE", "6"],
          ],
          caption: "Niveau 3 : des mots de cinq lettres. La dernière est la plus longue du niveau.",
        },
      ],
    },
    {
      heading: "Les utiliser comme fiche à imprimer",
      blocks: [
        {
          type: "ul",
          items: [
            "Imprimez cette page, ou recopiez chaque mot de départ et d'arrivée sur une feuille, avec une ligne vide par étape entre les deux.",
            "Pliez la feuille ou cachez le bas avant de la distribuer : toutes les solutions sont dans la dernière partie.",
            "Avec les plus jeunes, restez au niveau 1 et laissez-les vérifier les mots dans un dictionnaire illustré.",
            "En classe, les échelles sont une façon calme de travailler l'orthographe et les sons des voyelles. Chronométrez une manche, ou faites jouer des binômes sur la même échelle.",
            "Toute solution qui respecte les règles avec le même nombre d'étapes vaut la nôtre.",
          ],
        },
      ],
    },
    {
      heading: "Solutions",
      blocks: [
        {
          type: "p",
          text: "Chaque solution ci-dessous est une échelle de longueur minimale, vérifiée avec les listes de mots de GameLake. Certaines énigmes ont plusieurs solutions aussi courtes : la vôtre peut être différente et tout aussi juste.",
        },
        {
          type: "h3",
          text: "Solutions du niveau 1",
        },
        {
          type: "table",
          head: ["N°", "Solution"],
          rows: [
            ["1", "MER → FER → FEU → JEU"],
            ["2", "MOT → MET → NET → NEZ"],
            ["3", "BON → MON → MOI → FOI"],
            ["4", "SOL → SON → NON → NOM"],
            ["5", "EAU → ELU → PLU → PEU → FEU"],
          ],
        },
        {
          type: "h3",
          text: "Solutions du niveau 2",
        },
        {
          type: "table",
          head: ["N°", "Solution"],
          rows: [
            ["6", "RIRE → PIRE → PILE → FILE → FILM"],
            ["7", "YEUX → VEUX → VEUT → VENT → DENT"],
            ["8", "RUSE → ROSE → ROUE → JOUE → JOIE"],
            ["9", "PEUR → PEUT → VEUT → VAUT → HAUT"],
            ["10", "ROLE → VOLE → VOIE → VOIR → NOIR"],
          ],
        },
        {
          type: "h3",
          text: "Solutions du niveau 3",
        },
        {
          type: "table",
          head: ["N°", "Solution"],
          rows: [
            ["11", "POMME → POEME → POETE → PORTE → PARTE → TARTE"],
            ["12", "HOMME → COMME → COMTE → COUTE → ROUTE → ROUGE"],
            ["13", "MILLE → AILLE → AIGLE → ANGLE → ONGLE → ONCLE"],
            ["14", "TOILE → VOILE → VOIRE → VOTRE → VITRE → TITRE → TIGRE"],
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["MER", "FER", "FEU", "JEU"],
                focus: ["1,0", "2,2", "3,0"],
                found: [["0,0", "0,2"], ["3,0", "3,2"]],
              },
              alt: "La solution 1 en échelle : MER, FER, FEU, JEU, avec la lettre changée entourée dans chaque ligne. La première lettre est entourée deux fois.",
              caption: "Solution 1 : la première lettre passe par M, F puis J.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["RUSE", "ROSE", "ROUE", "JOUE", "JOIE"],
                focus: ["1,1", "2,2", "3,0", "4,2"],
                found: [["0,0", "0,3"], ["4,0", "4,3"]],
              },
              alt: "La solution 8 en échelle : RUSE, ROSE, ROUE, JOUE, JOIE, avec la lettre changée entourée dans chaque ligne. La troisième lettre est entourée deux fois.",
              caption: "Solution 8 : la troisième lettre passe par S, U puis I.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["HOMME", "COMME", "COMTE", "COUTE", "ROUTE", "ROUGE"],
                focus: ["1,0", "2,3", "3,2", "4,0", "5,3"],
                found: [["0,0", "0,4"], ["5,0", "5,4"]],
              },
              alt: "La solution 12 en échelle : HOMME, COMME, COMTE, COUTE, ROUTE, ROUGE, avec la lettre changée entourée dans chaque ligne. La première et la quatrième lettre sont entourées deux fois chacune.",
              caption: "Solution 12 : la 1re lettre passe par H, C, R et la 4e par M, T, G.",
            },
          ],
        },
      ],
    },
    {
      heading: "Créez votre propre échelle de mots",
      blocks: [
        {
          type: "ol",
          items: [
            "Choisissez deux mots de même longueur qui vont ensemble : des contraires (EAU, FEU), une paire (POMME, TARTE) ou un thème (LOUP, CHAT).",
            "Essayez de les relier en écrivant chaque étape sous la précédente.",
            "Une fois une échelle trouvée, cherchez-en une plus courte. La plus courte que vous trouvez est votre par.",
            "Échangez avec un ami et voyez qui grimpe en moins d'étapes.",
          ],
        },
        {
          type: "p",
          text: "Toutes les paires ne se relient pas, et certaines demandent des détours étonnamment longs. Pour des échelles à l'infini et toujours solubles, jouez à [Échelle de mots sur GameLake](/fr/jeux/echelle-de-mots/) : niveaux Facile, Moyen et Difficile, et une nouvelle échelle du jour chaque jour. Nouveau dans le jeu ? Commencez par [comment jouer à l'échelle de mots](/fr/guides/comment-jouer-echelle-de-mots/), puis lisez les [astuces pour l'échelle de mots](/fr/guides/astuces-echelle-de-mots/). Si ce genre d'énigme vous plaît, essayez ensuite de [trouver un mot avec des lettres mélangées](/fr/guides/trouver-un-mot-avec-des-lettres-melangees/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est un exemple d'échelle de mots ?",
      "De MER à JEU : MER, FER, FEU, JEU. Chaque étape change une lettre et forme un vrai mot, et l'échelle se termine sur le mot d'arrivée.",
    ],
    [
      "Une échelle de mots peut-elle avoir plusieurs solutions ?",
      "Oui. Beaucoup d'énigmes ont plusieurs solutions aussi courtes. Toute échelle qui respecte les règles avec le même nombre d'étapes est juste.",
    ],
    [
      "Quelles échelles de mots conviennent aux enfants ?",
      "Celles de 3 lettres avec des mots familiers, comme MER à JEU ou MOT à NEZ. Les échelles du niveau 1 de cette page se résolvent en trois ou quatre étapes avec des mots que les enfants connaissent déjà.",
    ],
    [
      "Comment vérifier une solution ?",
      "Vérifiez que chaque mot existe, que chacun diffère du précédent par une seule lettre et que les lettres restent à la même place.",
    ],
    [
      "Où jouer à l'échelle de mots en ligne ?",
      "Échelle de mots sur GameLake est gratuit dans le navigateur, avec trois niveaux, une échelle du jour et des courses entre amis.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-tips", "how-to-unscramble-words", "word-search-for-kids"],
};

export default article;
