import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "halloween-word-scramble",
  slug: "mots-melanges-halloween",
  game: "scramble",
  title: "Mots mélangés d'Halloween : 30 énigmes avec réponses",
  seoTitle: "Mots mélangés d'Halloween avec réponses | GameLake",
  description:
    "30 mots mélangés d'Halloween en trois niveaux, avec des indices qui font peur et les réponses. Faciles pour les enfants, coriaces pour les adultes.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Voici **30 mots mélangés d'Halloween** en trois niveaux : **10 faciles**, **10 moyens** et **10 difficiles**, chacun avec un indice. Les **réponses sont en bas** de la page pour vérifier. À distribuer lors d'une fête d'Halloween, en classe fin octobre ou pour un duel avec un ami sur la liste difficile.",
  sections: [
    {
      heading: "Comment ça marche",
      blocks: [
        {
          type: "p",
          text: "Remettez les lettres dans l'ordre pour trouver 30 mots d'Halloween, de CHAT et SORCIÈRE à LOUP-GAROU et ÉPOUVANTAIL. Chaque énigme est un mot aux lettres mélangées. Lisez l'indice, remettez les lettres dans l'ordre et écrivez le mot. Les réponses en plusieurs mots s'écrivent attachées, comme DESBONBONSOUUNSORT.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Halloween", tiles: "QETSTELEU", slots: "SQU______" },
          alt: "Les lettres mélangées Q E T S T E L E U sur des tuiles crème et, dessous, la ligne de réponse commencée : S Q U vide vide vide vide vide vide.",
          caption: "À mi-chemin : une fois les premières lettres en place, le reste du mot est bien plus facile à voir.",
        },
      ],
    },
    {
      heading: "Facile : 10 mots courts",
      blocks: [
        {
          type: "table",
          head: ["#", "Mélangé", "Indice"],
          rows: [
            ["1", "ATHC", "Noir et porte-bonheur (ou pas)"],
            ["2", "SEIRROCÈ", "Vole sur un balai"],
            ["3", "UELN", "Pleine et brillante"],
            ["4", "RPEU", "Ce que donnent les fantômes"],
            ["5", "IUHBO", "Fait hou hou"],
            ["6", "IRENÉAGA", "Huit pattes"],
            ["7", "PCEA", "Le vampire la porte"],
            ["8", "SQUMAE", "Cache le visage"],
            ["9", "LBAIA", "Pour voler"],
            ["10", "BBSNNOO", "Ce qu'on récolte"],
          ],
          caption: "Mots mélangés d'Halloween faciles : des mots courts pour les petits.",
        },
      ],
    },
    {
      heading: "Moyen : 10 mots plus longs",
      blocks: [
        {
          type: "table",
          head: ["#", "Mélangé", "Indice"],
          rows: [
            ["11", "IUIETLOLRC", "On y sculpte un visage"],
            ["12", "FEÔMANT", "Blanc et transparent"],
            ["13", "QETSTELEU", "Rien que des os"],
            ["14", "EMÉTEUGINSD", "Ce qu'on porte"],
            ["15", "OMTESRN", "Vit sous le lit"],
            ["16", "EMZIBO", "Mort qui marche"],
            ["17", "NDOUARCH", "La marmite de la sorcière"],
            ["18", "OTELI", "L'araignée la tisse"],
            ["19", "EELNRNAT", "Lumière qu'on tient à la main"],
            ["20", "BEOMT", "Avec une pierre dessus"],
          ],
          caption: "Mots mélangés d'Halloween de niveau moyen.",
        },
      ],
    },
    {
      heading: "Difficile : 10 mots coriaces",
      blocks: [
        {
          type: "table",
          head: ["#", "Mélangé", "Indice"],
          rows: [
            ["21", "ERIVMAP", "A des crocs et déteste l'ail"],
            ["22", "CTERIMÈEI", "Là où sont les tombes"],
            ["23", "ORGLOUUAP", "Deux mots : change à la pleine lune"],
            ["24", "OINLUATÉAPV", "Se tient dans le champ"],
            ["25", "BNSNBUUDSNOOOTSREO", "Ce qu'on dit à la porte"],
            ["26", "THEÉAN", "Une maison…"],
            ["27", "RECÂN", "Tête de squelette"],
            ["28", "EMIMO", "Enveloppée de bandelettes"],
            ["29", "INOPTO", "La sorcière la prépare"],
            ["30", "ISSOUHVRACUE", "Deux mots : vole la nuit"],
          ],
          caption: "Mots mélangés d'Halloween difficiles : des mots longs et des expressions attachées.",
        },
      ],
    },
    {
      heading: "Astuces pour les résoudre",
      blocks: [
        {
          type: "ul",
          items: ["**Lisez d'abord l'indice** et citez quelques mots du thème qui pourraient convenir. Puis voyez lequel utilise exactement ces lettres.", "**Trouvez la première lettre.** Une fois qu'elle est en place, le reste du mot vient souvent tout seul.", "**Découpez les longs.** Certaines réponses difficiles sont plusieurs mots attachés, comme DESBONBONSOUUNSORT. Si les lettres semblent trop nombreuses pour un seul mot, essayez de les couper.", "**Écrivez les lettres en cercle.** Les voir dans un autre ordre fait sauter le mot aux yeux ; dans le jeu en ligne, le bouton Mélanger fait pareil."],
        },
        {
          type: "p",
          text: "Vous trouverez d'autres techniques, avec des exemples, dans notre guide pour [trouver un mot avec des lettres mélangées](/fr/guides/trouver-un-mot-avec-des-lettres-melangees/).",
        },
      ],
    },
    {
      heading: "Idées pour les fêtes et la classe",
      blocks: [
        {
          type: "p",
          text: "Cachez les mots mélangés dans la maison comme une chasse au trésor : chaque réponse vaut un bonbon. Pour imprimer les énigmes, utilisez le bouton d'impression du navigateur : les réponses sont dans leur propre section à la fin, vous pouvez donc arrêter l'impression avant.",
        },
        {
          type: "p",
          text: "Envie de plus ? [Mots mélangés sur GameLake](/fr/jeux/mots-melanges/) propose huit nouveaux mots d'un thème à chaque manche, avec les niveaux Facile, Moyen et Difficile, un défi du jour et des courses contre un ami.",
        },
      ],
    },
    {
      heading: "Réponses",
      blocks: [
        {
          type: "table",
          head: ["#", "Mélangé", "Réponse"],
          rows: [
            ["1", "ATHC", "CHAT"],
            ["2", "SEIRROCÈ", "SORCIÈRE"],
            ["3", "UELN", "LUNE"],
            ["4", "RPEU", "PEUR"],
            ["5", "IUHBO", "HIBOU"],
            ["6", "IRENÉAGA", "ARAIGNÉE"],
            ["7", "PCEA", "CAPE"],
            ["8", "SQUMAE", "MASQUE"],
            ["9", "LBAIA", "BALAI"],
            ["10", "BBSNNOO", "BONBONS"],
            ["11", "IUIETLOLRC", "CITROUILLE"],
            ["12", "FEÔMANT", "FANTÔME"],
            ["13", "QETSTELEU", "SQUELETTE"],
            ["14", "EMÉTEUGINSD", "DÉGUISEMENT"],
            ["15", "OMTESRN", "MONSTRE"],
            ["16", "EMZIBO", "ZOMBIE"],
            ["17", "NDOUARCH", "CHAUDRON"],
            ["18", "OTELI", "TOILE"],
            ["19", "EELNRNAT", "LANTERNE"],
            ["20", "BEOMT", "TOMBE"],
            ["21", "ERIVMAP", "VAMPIRE"],
            ["22", "CTERIMÈEI", "CIMETIÈRE"],
            ["23", "ORGLOUUAP", "LOUPGAROU"],
            ["24", "OINLUATÉAPV", "ÉPOUVANTAIL"],
            ["25", "BNSNBUUDSNOOOTSREO", "DESBONBONSOUUNSORT"],
            ["26", "THEÉAN", "HANTÉE"],
            ["27", "RECÂN", "CRÂNE"],
            ["28", "EMIMO", "MOMIE"],
            ["29", "INOPTO", "POTION"],
            ["30", "ISSOUHVRACUE", "CHAUVESOURIS"],
          ],
          caption: "Les 30 réponses.",
        },
      ],
    },
  ],
  faq: [
      [
          "Que sont les mots mélangés d'Halloween ?",
          "Un jeu où des mots d'Halloween ont leurs lettres mélangées : il faut les remettre dans l'ordre pour retrouver chaque mot. Un indice ou un thème aide à deviner."
      ],
      [
          "Où sont les réponses ?",
          "Dans la section des réponses en bas de cette page, numérotées de 1 à 30 comme les énigmes."
      ],
      [
          "Est-ce adapté aux enfants ?",
          "Oui. La liste facile utilise des mots courts que presque tous les enfants connaissent ; la difficile est un bon défi pour les adultes."
      ],
      [
          "Peut-on jouer aux mots mélangés en ligne ?",
          "Oui. Mots mélangés sur GameLake est gratuit dans le navigateur, avec des manches à thème, trois niveaux, un défi du jour et des courses contre un ami."
      ]
  ],
  related: ["how-to-unscramble-words", "christmas-word-scramble", "thanksgiving-word-scramble", "how-to-find-words-in-a-word-search"],
};

export default article;
