import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-by-number",
  slug: "comment-faire-un-coloriage-magique",
  game: "colorbynumber",
  title: "Comment faire un coloriage magique : règles et astuces",
  seoTitle: "Comment faire un coloriage magique | GameLake",
  description: "Comment marche le coloriage magique : choisir une couleur, colorier ses cases numérotées, glisser, zoomer, le dessin du jour et colorier à plusieurs.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Dans un coloriage magique, chaque case du dessin porte un **numéro**, et chaque numéro correspond à une **couleur** de la liste. Choisissez une couleur, puis coloriez **toutes les cases qui portent son numéro** : touchez-les une à une ou **glissez sur une zone** pour la remplir d'un coup. Seules les cases au bon numéro prennent la couleur, vous ne pouvez donc pas abîmer le dessin. Quand toutes les cases sont coloriées, le dessin est fini.",
  sections: [
    {
      "heading": "Le but : chaque case dans sa couleur",
      "blocks": [
        {
          "type": "p",
          "text": "Un coloriage magique commence comme une grille de cases pâles, chacune avec un petit numéro. La liste des couleurs à côté du dessin (ou dessous) indique quelle couleur va avec chaque numéro. Coloriez-les toutes et le dessin apparaît : une montgolfière, un phare au crépuscule, un chat endormi et 22 autres, tous dessinés pour GameLake."
        },
        {
          "type": "ul",
          "items": [
            "Les dessins existent en **trois tailles** : Facile fait 20 × 20 cases, Normal 32 × 32 et Difficile 48 × 48.",
            "Le même dessin est pareil dans toutes les tailles ; plus il est grand, plus il a de détails (et plus il prend de temps).",
            "Votre progression **est enregistrée sur chaque dessin** : vous pouvez vous arrêter en route et revenir plus tard.",
            "[Jouez au coloriage magique](/fr/jeux/coloriage-magique/) gratuitement, sans téléchargement."
          ]
        }
      ]
    },
    {
      "heading": "Comment colorier",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Choisissez une couleur.** Ses cases prennent une teinte légère pour les repérer d'un coup d'œil.",
            "**Touchez une case** de ce numéro pour la colorier. Si vous touchez un autre numéro, le jeu vous dit quel numéro porte cette case.",
            "**Glissez** sur les lignes et les zones : un seul geste colorie toutes les cases qui correspondent sous votre doigt et saute les autres.",
            "Quand une couleur est finie, **la suivante est choisie** pour vous."
          ]
        }
      ]
    },
    {
      "heading": "Zoomer sur les grands dessins",
      "blocks": [
        {
          "type": "p",
          "text": "Sur un téléphone, pincez avec deux doigts pour zoomer et glissez avec deux doigts pour vous déplacer. Sur un ordinateur, tournez la molette pour zoomer là où se trouve le pointeur, faites glisser avec le bouton droit pour vous déplacer ou appuyez sur + et - (0 affiche tout le dessin). Les numéros apparaissent dès que les cases sont assez grandes pour être lues. Les touches 1 à 9 choisissent les couleurs."
        }
      ]
    },
    {
      "heading": "Astuces",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Commencez par les grandes couleurs.** Les fonds comme le ciel ou l'herbe vont vite en longs glissés et font apparaître le dessin tôt.",
            "**Finissez une couleur avant de changer.** Le chiffre à côté de chaque couleur indique combien de cases il reste.",
            "**Une case vous échappe ?** Touchez Hops : il montre la case la plus proche de votre couleur et l'amène à l'écran. (Un dessin fini avec son aide ne va pas dans le classement.)",
            "**Essayez Difficile sur ordinateur** ou avec le zoom sur téléphone : 2 304 cases donnent les dessins les plus détaillés."
          ]
        }
      ]
    },
    {
      "heading": "Le dessin du jour et colorier ensemble",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque jour, tout le monde reçoit le même dessin en taille Normal, et le finir prolonge votre série. Avec Colorier ensemble, jusqu'à quatre personnes colorient le même dessin en même temps depuis leur téléphone ou leur ordinateur : envoyez le lien, choisissez vos couleurs et regardez les curseurs des autres bouger. Hops colorie aux places libres."
        }
      ]
    }
  ],
  related: ["how-to-play-categories-game"],
  faq: [["Peut-on colorier une case de la mauvaise couleur ?", "Non. Une case ne prend que la couleur de son numéro, le dessin est donc toujours juste."], ["Combien de temps prend un dessin ?", "Un dessin de 20 × 20 prend quelques minutes ; un de 48 × 48 peut prendre une demi-heure ou plus. Le chrono ne tourne que pendant que vous coloriez."], ["Le coloriage magique est-il gratuit ?", "Oui. Les 25 dessins dans les trois tailles sont gratuits, sans compte ni téléchargement."], ["Peut-on jouer entre amis ?", "Oui. Choisissez Colorier ensemble sur la carte de départ, envoyez le lien, et jusqu'à quatre personnes colorient le même dessin à la fois."]],
};

export default article;
