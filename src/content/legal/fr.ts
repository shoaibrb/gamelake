import type { LegalSet } from "./types";

const fr: LegalSet = {
  updatedLabel: "Dernière mise à jour",
  about: {
    title: "À propos de GameLake",
    description: "GameLake est un site de jeux gratuits dans le navigateur : {games} jeux à jouer seul, avec des amis en ligne ou sur un même appareil, en 12 langues.",
    sections: [
      {
        heading: "Ce qu'est GameLake",
        body: [
          "GameLake est un site de jeux gratuits qui tourne dans le navigateur du téléphone, de la tablette ou de l'ordinateur. Il propose {games} jeux, tous faits par nous, chacun avec son style et ses sons.",
          "Catégories : jeux de cartes, jeux de société, jeux de réflexion, jeux de lettres, arcade, jeux io et jeux idle, plus des jeux pour couples et entre amis.",
        ],
      },
      {
        heading: "Jouer ensemble",
        body: [
          "{online} jeux se jouent en ligne. Envoyez à un ami un lien ou un code de six lettres, publiez un défi ouvert ou jouez sur un même appareil. Si personne ne vient, Hops prend la place libre.",
          "Avec un compte, vous ajoutez des amis, voyez qui est en ligne et discutez aux tables privées (13 ans et plus).",
        ],
      },
      {
        heading: "Du nouveau chaque jour",
        body: [
          "{daily} jeux ont un défi du jour, le même pour tout le monde ce jour-là. Gardez votre série, montez de niveau, gagnez des récompenses et grimpez dans les classements.",
        ],
      },
      {
        heading: "Douze langues",
        body: [
          "Anglais, espagnol, portugais, turc, français, allemand, polonais, italien, néerlandais, suédois, japonais et coréen. Les jeux de lettres utilisent de vraies listes de mots pour chaque langue : des mots croisés en français sont vraiment en français.",
        ],
      },
      {
        heading: "Équitable par principe",
        body: [
          "C'est l'habileté qui compte. Puzzles, donnes et niveaux viennent uniquement des règles du jeu, jamais de votre façon de jouer : rien n'est réglé pour vous faire perdre. Bloqué ? Touchez Hops pour Apprends-moi : il montre le coup suivant et explique pourquoi.",
          "Les publicités n'apparaissent jamais dans un jeu ni sur la page d'accueil. Les guides et les pages de jeu peuvent afficher des annonces Google autour du contenu.",
        ],
      },
      {
        heading: "À votre façon",
        body: [
          "Jouez en invité sans rien remplir. Un compte ne demande qu'un nom d'utilisateur et un mot de passe, sans e-mail, et garde votre progression sur tous vos appareils. Chaque jeu peut être enregistré pour jouer hors ligne.",
        ],
      },
      {
        heading: "Qui gère GameLake",
        id: "contact",
        body: [
          "GameLake est indépendant et crée ses propres jeux. Idées, bugs ou questions : [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Mentions open source",
        body: [
          "Les listes de mots utilisent les données de wordfreq de Robyn Speer et ses contributeurs (CC BY-SA 4.0). L'analyse de parties des Échecs utilise [Stockfish](https://stockfishchess.org) (GNU GPL v3 ; [licence et code source](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    description: "Ce que GameLake enregistre sur votre appareil et nos serveurs, pourquoi, combien de temps, vos choix et vos droits, et comment le supprimer.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "En bref",
        body: [
          "GameLake collecte le moins de données possible. Vous n'avez pas besoin de nous donner votre nom ni votre e-mail pour jouer. Nous ne vendons pas vos données et vous pouvez supprimer votre compte et vos scores à tout moment. Les publicités n'apparaissent jamais dans un jeu ; les guides et les pages de jeu peuvent afficher des annonces Google autour du contenu, qui n'utilisent des cookies qu'avec votre consentement lorsque la loi l'exige.",
        ],
      },
      {
        heading: "Qui gère GameLake",
        body: ["GameLake (gamelake.com) est responsable des données décrites ici. Contact : hello@gamelake.com."],
      },
      {
        heading: "Ce qui est enregistré sur votre appareil",
        body: [
          "Pour que les jeux fonctionnent, nous conservons quelques éléments dans le stockage local de votre navigateur : votre progression et vos parties sauvegardées, vos réglages comme le son, votre niveau, vos XP et les récompenses que vous utilisez, ainsi que, une fois que vous avez terminé une partie, une clé de session aléatoire qui relie cet appareil à votre joueur invité ou à votre compte.",
          "Tant qu'un onglet est ouvert, il garde aussi un court repère des données les plus récentes reçues de notre base de données, pour que les pages que vous ouvrez ensuite affichent vos derniers scores et réglages. Il ne contient rien sur vous et disparaît quand vous fermez l'onglet.",
          "Ces données restent sur votre appareil. Vous pouvez les supprimer à tout moment en effaçant les données de ce site dans votre navigateur.",
        ],
      },
      {
        heading: "Ce qui est enregistré sur nos serveurs",
        body: [
          "Profil de joueur : un identifiant de joueur aléatoire, votre pseudo (un pseudo aléatoire comme « Ripple902 » tant que vous ne le changez pas), votre niveau, les récompenses que vous utilisez et votre progression, afin de pouvoir les restaurer sur un autre appareil. Nous conservons aussi un pays approximatif (un code à deux lettres fourni par Cloudflare, jamais votre IP ni votre ville), que notre équipe voit à côté de votre profil.",
          "Compte (uniquement si vous en créez un) : votre nom d'utilisateur et un mot de passe haché de manière sécurisée. Nous n'enregistrons jamais votre mot de passe lui-même, et une adresse e-mail seulement si vous en ajoutez une ou vous connectez avec Google ou Discord (voir plus bas). Si vous ne pouvez plus accéder à votre compte, notre équipe peut créer un lien à usage unique (valable une fois, pendant 24 heures) pour choisir un nouveau mot de passe ; nous ne le voyons jamais. Nous gardons une trace des changements faits par notre équipe sur un compte, comme un score corrigé ou une récompense offerte, jusqu'à la suppression du compte. Certains jeux gardent aussi une copie de votre partie sur votre compte, pour que vous puissiez la reprendre sur un autre appareil (pour l'instant : Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Elle est remplacée à chaque partie et supprimée avec votre compte.",
          "Scores : le jeu, le mode, le score, si vous avez gagné et quand vous avez joué, pour que les classements et votre historique fonctionnent. Votre pseudo, votre niveau, votre cadre et votre titre sont affichés publiquement dans les classements.",
          "Ligues (avec un compte) : chaque partie terminée ajoute des points de ligue sur notre serveur à partir du jeu, du mode, de votre victoire ou non et du jour ; les parties en ligne sont ajoutées par le serveur des tables. Nous gardons vos points, votre ligue et votre groupe de chaque semaine, les jours où vous avez joué, la fin de chaque semaine (place, montée ou descente), les prix de ligue, les jeux où vous avez gagné des points et les signes entre amis (un par jour). Votre pseudo, drapeau, niveau, cadre, points et jours joués sont montrés aux autres joueurs de votre groupe et dans les classements. Les comptes du jour sont supprimés après 3 jours et les signes après 2 ; l'historique des semaines reste tant que vous avez un compte et est supprimé avec lui. Cet appareil retient les places de votre groupe vues la dernière fois (gl-lb-seen) et les parties en attente d'envoi (gl-league-q).",
          "Statistiques d'utilisation anonymes : chaque jour, nous comptons combien de fois les pages sont ouvertes et combien de parties sont commencées et terminées, par langue et par type d'appareil (téléphone, tablette ou ordinateur). Ces comptages ne sont liés ni à vous, ni à votre appareil, ni à votre adresse IP. Pour distinguer les visiteurs des pages vues, chaque visite reçoit aussi un code visiteur du jour : un code à sens unique calculé à partir de votre adresse IP et de votre type de navigateur, mélangés à une clé aléatoire qui change chaque jour puis est supprimée. Nous ne conservons jamais l'adresse IP ; le code ne permet pas de vous identifier, change d'un jour à l'autre et est supprimé au bout de 35 jours.",
          "Activité des visites et des parties : pendant une visite, nous enregistrons les jeux que tu ouvres, commences, termines ou abandonnes, le temps pendant lequel tu joues activement (seulement quand la page est ouverte et que tu l'utilises), et si tu partages un jeu, invites quelqu'un ou demandes une revanche, avec ton code pays, le type d'appareil, la langue et d'où tu viens (par exemple un moteur de recherche, l'appli qui a ouvert le lien ou les balises de campagne du lien) et la page par laquelle tu es arrivé. Si tu as un compte ou un profil invité, ces données y sont liées pour que notre équipe puisse voir l'activité d'un joueur. Pour compter les visiteurs qui reviennent, nous utilisons un cookie, gl_v, qui contient un code aléatoire. Il n'est envoyé qu'à notre adresse de comptage, dure 13 mois et se renouvelle quand tu reviens. Là où la loi exige un consentement (UE/EEE, Royaume-Uni, Suisse, Turquie et Brésil), il n'est créé qu'après ton accord dans l'avis sur les cookies, et jamais si ton navigateur envoie le signal Global Privacy Control ; si tu refuses plus tard, il est supprimé à ta visite suivante. Pour écarter les robots, nous vérifions aussi si une visite vient du réseau d'un centre de données. Ces données sont supprimées au bout de 13 mois. Nous comptons aussi quand le logo ou le bouton d'un sponsor est affiché ou touché, et quand une récompense sponsorisée est gagnée ou portée, pour donner des totaux aux sponsors ; ils ne savent jamais qui tu es. Pour chaque partie, nous comptons aussi combien de fois tu touches l’écran ou appuies sur une touche dans le jeu, et nous notons si tu es parti alors que son écran d’accueil était encore affiché, pour voir où un jeu perd ses joueurs. Quand nous publions une notification (dans la cloche de Profil ou en carte dans le coin de la page), nous comptons quand elle s'affiche, est fermée ou quand son bouton est touché. Ton navigateur retient les notifications que tu as vues et fermées (gl-notice-seen, gl-notice-closed, gl-notice-shown) et, si tu as un compte, celles que tu as fermées sont enregistrées avec ta progression pour rester fermées sur tes autres appareils. Quand tu partages ou ouvres un lien d'invitation, crées ou rejoins une table en ligne, ou lances une partie rapide, nous enregistrons aussi le code court de cette table et si tu as eu une place (et sinon, pourquoi : par exemple la table était pleine ou notre serveur n'a pas répondu), pour que notre équipe voie quelles invitations marchent et qui a joué avec qui. Nous notons aussi le fuseau horaire de votre appareil (par exemple UTC+3), pour que notre équipe voie les heures de jeu à votre heure locale. Pour certains jeux, nous notons aussi jusqu'où une partie est allée (par exemple la question, la carte ou le cadenas atteint), pour voir où les gens s'arrêtent. Nous enregistrons aussi les pages que vous ouvrez pendant une visite (par exemple un guide, un jeu ou une page de catégorie), dans quel ordre et combien de temps vous passez activement sur chacune, pour voir quelles pages les gens lisent et s'ils vont ensuite jouer. Ces enregistrements de pages sont supprimés au bout de 100 jours.",
          "Rapports d'erreur : si quelque chose plante sur une page, elle nous envoie le message d'erreur, la page et le jeu, la version du site et une courte description de l'appareil (comme \"iOS, Safari, téléphone\"), pour que nous puissions corriger le problème. Rien ne permet de t'identifier, et les rapports sont supprimés au bout de 30 jours.",
          "Journaux de sécurité : pour empêcher que des personnes devinent des mots de passe ou saturent le site, nous enregistrons brièvement l'adresse IP utilisée lors des tentatives de connexion, d'inscription et de création de joueur invité. Ces journaux sont supprimés au bout de 24 heures.",
        ],
      },
      {
        heading: "Connexion avec Google, Discord ou un e-mail",
        body: [
          "Vous pouvez vous inscrire ou vous connecter avec Google ou Discord au lieu d'un mot de passe. Nous recevons alors d'eux le numéro de votre compte chez eux, le nom que vous y utilisez et votre adresse e-mail (de Discord seulement si Discord l'a vérifiée). Nous les utilisons seulement pour vous connecter, afficher le nom la première fois et permettre à « Mot de passe oublié ? » de vous joindre. Nous ne publions jamais rien en votre nom et ne recevons jamais vos contacts ni votre mot de passe. Vous pouvez retirer Google ou Discord dans Moi › Réglages › Moyens de connexion (tant qu'il reste un moyen de vous connecter) ; supprimer votre compte supprime tout.",
          "Si vous ajoutez vous-même un e-mail, nous envoyons un message avec un lien pour le confirmer ; le lien marche 24 heures. Quand vous utilisez « Mot de passe oublié ? », nous envoyons un lien à l'e-mail de votre compte pour que vous choisissiez vous-même un nouveau mot de passe ; il marche une fois, pendant 30 minutes. Nous n'envoyons aucun autre e-mail et ne vous ajoutons à aucune liste de diffusion. Les e-mails partent par le service e-mail de Cloudflare.",
        ],
      },
      {
        heading: "Chat aux tables privées",
        body: [
          "Aux tables ouvertes avec le lien d'un ami, les joueurs qui ont un compte et ont terminé 3 parties en ligne peuvent écrire ; les tables de partie rapide n'ont que des émotes toutes prêtes. Le chat est réservé aux 13 ans et plus.",
          "Chaque message écrit est conservé avec votre identifiant de joueur, votre nom d'utilisateur, le code de la table, le jeu et l'heure, y compris les messages bloqués par notre filtre automatique (jamais montrés à personne). Nous les gardons 30 jours pour pouvoir vérifier les signalements et protéger les joueurs, puis nous les supprimons. Si un joueur est signalé, averti, rendu muet ou banni, ses messages sont conservés avec ce dossier jusqu'à 1 an.",
          "Quand quelqu'un signale un joueur, le signalement garde une copie des derniers messages de la table. Les signalements, mises en sourdine et bannissements, ainsi que vos éventuels appels, sont conservés 1 an pour garder trace de leur traitement, et peuvent être transmis aux autorités si la loi l'exige. Masquer les messages de quelqu'un ne change que votre écran et n'est pas conservé.",
          "Pour qu'un joueur banni ne puisse pas simplement créer un autre compte, nous conservons aussi une empreinte codée du réseau depuis lequel tu écris : un hachage à sens unique, avec clé, de ton adresse IP (l'adresse elle-même n'est jamais conservée). Elle est supprimée après 30 jours. Si un compte est banni, les empreintes de ses réseaux sont conservées tant que dure le bannissement, 30 jours au plus, et un nouveau compte créé après le bannissement qui écrit depuis l'un d'eux est mis en attente jusqu'à notre vérification. Les comptes créés avant le bannissement ne sont jamais concernés.",
          "Le filtre et les mises en sourdine automatiques fonctionnent sur nos serveurs ; une personne de notre équipe examine les signalements et les appels. Vous pouvez faire appel d'une mise en sourdine ou d'un bannissement une fois depuis le chat.",
        ],
      },
      {
        heading: "Amis, défis et notifications",
        body: [
          "Avant de discuter ou d'ajouter des amis, nous vous demandons votre année de naissance. Nous gardons seulement si vous avez 13 ans ou plus, jamais l'année : sur votre compte et sur cet appareil (gl-age). Moins de 13 ans : pas de chat ni d'amis ; tous les jeux, en ligne compris, restent accessibles. Pour protéger les enfants de moins de 13 ans, les messages du chat sont vérifiés automatiquement au cas où quelqu'un dirait avoir moins de 13 ans, et les joueurs peuvent signaler quelqu'un qui semble avoir moins de 13 ans. Notre équipe peut alors consulter le chat, les parties et les personnes avec qui joue ce compte, et peut le passer en moins de 13 ans ou reposer la question de l'âge.",
          "Avec un compte, vous pouvez ajouter des amis. Nous gardons vos amis, les demandes d'ami (effacées après 60 jours sans réponse), les joueurs que vous bloquez et avec quel compte vous avez joué en ligne et quand (effacé après 90 jours ; sert pour « vous avez joué ensemble » et pour savoir qui peut vous envoyer des demandes). Vos choix de confidentialité (qui peut vous envoyer des demandes, vous défier, vous voir en ligne) sont gardés avec votre compte. Tout commence en privé, et tout est effacé avec votre compte.",
          "Les défis ouverts que vous lancez restent sur notre serveur de tables 10 minutes au plus, avec votre nom de joueur, votre niveau et le jeu ; rien d'autre n'est gardé. Vos amis voient que vous êtes en ligne seulement quand GameLake est ouvert dans l'un de vos onglets, et seulement si vous l'autorisez. À une table en ligne, les autres joueurs voient un petit drapeau du pays d'où vient votre connexion ; la table l'oublie à sa fermeture.",
          "Quand vos amis peuvent voir que vous êtes en ligne, ils voient aussi sur quelle page de jeu vous êtes (« Joue aux Échecs ») ; rien n'est gardé quand vous la fermez. Pour une partie entre deux comptes, nous gardons combien de fois chacun a gagné contre l'autre à ce jeu (effacé après un an), pour qu'Amis affiche « vous menez 2–1 contre elle ».",
          "Si vous activez les notifications, nous gardons l'adresse push de votre navigateur, votre langue, votre fuseau horaire et, si vous êtes connecté, votre compte, pour que le défi d'un ami ou un défi relevé vous parvienne. Chaque push est vide ; votre appareil nous demande le texte, que nous gardons 30 jours dans votre boîte de notifications sur Profil. Nous n'en envoyons pas entre 23 h et 8 h à votre heure. Désactivez-les quand vous voulez dans Profil › Réglages.",
          "Dans Profil › Réglages, vous choisissez les notifications que vous recevez : défis du jour, série sur le point de s'arrêter (à 20 h, d'après votre progression enregistrée : dernier jour de défi, série et boucliers), défis et revanches, et récompenses débloquées (comme la couronne de la semaine passée). Nous gardons ces choix avec votre adresse push et sur cet appareil (gl-push-off). Avec un compte, les défis, la série sur le point de s'arrêter et les couronnes arrivent aussi dans votre boîte de notifications sur Profil, même notifications coupées ; cet appareil retient ce que vous y avez lu ou écarté et les récompenses qu'il a vues se débloquer (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). Votre progression garde aussi quelques chiffres de chaque mois (parties jouées, jeu favori, meilleure série de défis du jour, meilleur rang de la semaine et nouveaux badges) pour le bilan du mois sur Profil ; l'image du bilan est créée sur votre appareil et ne va nulle part si vous ne la partagez pas ou ne l'enregistrez pas. Cet appareil retient la dernière fois que vous avez ouvert Profil et votre rang de la semaine (gl-me-seen, gl-me-rank0), pour la carte « Pendant votre absence » et les places gagnées cette semaine. Quand le joueur juste au-dessus de vous dans le classement de la semaine bat l'un de vos records, Profil et la boîte de notifications vous le disent, d'après les scores déjà présents dans les classements ; cet appareil retient quand il vous l'a montré la première fois (gl-rival-seen).",
        ],
      },
      {
        heading: "Si vous nous proposez un jeu",
        body: [
          "Quand vous envoyez un jeu depuis la page Développeurs, nous enregistrons votre nom ou celui de votre studio, votre adresse email, le titre, la description, la catégorie et les langues du jeu, les liens que vous indiquez, la langue de la page et la date d'envoi. Nous les utilisons uniquement pour examiner le jeu et vous répondre à son sujet, avec votre accord. Nous ne vous inscrivons à aucune liste de diffusion.",
          "Nous conservons les envois jusqu'à 12 mois après la fin de l'examen, ou plus longtemps pour les jeux publiés (afin de vous créditer). Écrivez à hello@gamelake.com et nous supprimerons le vôtre plus tôt. Pour limiter le spam, l'adresse IP utilisée pour envoyer le formulaire est conservée dans nos journaux de sécurité 24 heures au maximum.",
          "Jeux intégrés : quand un jeu GameLake est intégré à un autre site, nous comptons combien de fois il se charge par jour et sur quel site (le nom de domaine uniquement), et combien de personnes différentes l'ont vu ce jour-là, avec le même code du jour. Les jeux intégrés ne créent pas de profil joueur et n'envoient pas de scores ; la progression reste dans le navigateur.",
        ],
      },
      {
        heading: "Si vous nous écrivez par email",
        body: [
          "Quand vous écrivez à hello@gamelake.com, nous conservons votre message, votre adresse email et votre nom tels que votre logiciel de messagerie les envoie, les pièces jointes et nos réponses dans notre propre boîte mail, hébergée chez Cloudflare (qui achemine aussi les emails que nous envoyons). Nous les utilisons uniquement pour vous répondre et ne vous ajoutons jamais à une liste de diffusion. Nous gardons chaque conversation jusqu'à 2 ans après le dernier message ; les messages que nous supprimons ou marquons comme spam sont effacés au bout de 30 jours. Demandez-le-nous et nous effacerons les vôtres plus tôt.",
        ],
      },
      {
        heading: "Si tu soutiens GameLake sur Patreon",
        onlyWhen: "support",
        body: [
          "Si tu choisis de soutenir GameLake sur Patreon, les paiements sont gérés par Patreon selon sa propre politique de confidentialité ; nous ne voyons jamais ta carte ni tes coordonnées bancaires. Quand tu connectes Patreon à ton compte GameLake, Patreon nous indique seulement ton numéro de compte Patreon, si tu soutiens GameLake et combien par mois. Nous le gardons avec ton compte pour activer ou retirer tes avantages et ton badge, et Patreon nous prévient quand cela change. Ton nom GameLake peut apparaître sur le mur des soutiens (jamais le montant) ; tu peux le masquer ou déconnecter Patreon dans Moi › Réglages, et il est effacé avec ton compte.",
        ],
      },
      {
        heading: "Pourquoi nous les utilisons",
        body: [
          "Nous utilisons ces données uniquement pour faire fonctionner les jeux, enregistrer votre progression, afficher les classements, assurer la sécurité du site et comprendre quels jeux plaisent aux joueurs. Notre base légale est la fourniture du service que vous demandez et notre intérêt légitime à le sécuriser et à l'améliorer.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "GameLake n'utilise pas de cookies pour jouer. Nous déposons un cookie de sécurité pour les administrateurs du site. Nous utilisons aussi Google Analytics (Google Ireland Limited et Google LLC), qui dépose les cookies _ga et _ga_ suivi d'un code. Ils durent jusqu'à 2 ans et nous aident à voir quelles pages et quels jeux sont utilisés, avec votre adresse IP anonymisée. Là où la loi exige votre consentement (UE/EEE, Royaume-Uni, Suisse, Turquie et Brésil), nous demandons une seule fois, avec un petit avis, et rien de Google ne se charge sans votre accord ; \"Refuser\" fonctionne aussi bien qu'\"Accepter\". Ailleurs, y compris aux États-Unis, Google Analytics fonctionne sauf si vous le refusez. Partout, vous pouvez changer d'avis à tout moment avec \"Réglages des cookies\" en bas de page (refuser supprime les cookies), et nous respectons le signal Global Privacy Control de votre navigateur. Dans l'UE/EEE, au Royaume-Uni et en Suisse, cette notice peut être le message de consentement de Google, qui vous demande aussi votre choix pour les annonces de nos guides (voir \"Publicité sur les guides\"). Notre propre compteur de visites utilise aussi un cookie, gl_v (un code aléatoire pour compter les visiteurs qui reviennent, 13 mois), avec les mêmes règles de consentement. Notre bandeau propose aussi « Plus d'options », où vous pouvez autoriser séparément la mesure d'audience et les annonces personnalisées ; sans annonces personnalisées, les annonces de GameLake n'utilisent pas de cookies pour vous profiler.",
        ],
      },
      {
        heading: "Publicité sur les guides",
        body: [
          "Nos guides de stratégie peuvent afficher des annonces de Google AdSense (Google Ireland Limited et Google LLC). Les jeux eux-mêmes et la page d'accueil n'affichent jamais de publicité. Les pages de jeu peuvent en afficher autour du jeu (à côté, sous la rangée de jeux et à côté du guide), jamais dans le jeu ; tout ce que cette section dit des guides s'applique aussi à elles. Sur les guides, Google et ses partenaires publicitaires peuvent utiliser des cookies et technologies similaires pour afficher des annonces, limiter le nombre de fois où vous les voyez, les mesurer et prévenir la fraude, et, si vous l'acceptez, choisir des annonces selon vos centres d'intérêt. Google agit en tant que responsable de traitement distinct ; vous pouvez voir comment Google utilise les données sur [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "Dans l'UE/EEE, au Royaume-Uni et en Suisse, nous demandons votre consentement avec le message de Google, qui liste les finalités et les partenaires publicitaires ; vous pouvez accepter, refuser ou choisir, et changer d'avis à tout moment via \"Réglages des cookies\" en bas de page. Si vous refusez, les guides peuvent continuer d'afficher des annonces simples qui n'utilisent pas de cookies pour établir votre profil. Aux États-Unis, vous pouvez désactiver les annonces personnalisées avec le lien de confidentialité que Google affiche sur les guides, ou à tout moment sur [myadcenter.google.com](https://myadcenter.google.com).",
          "Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites précédentes sur GameLake ou sur d'autres sites. Les cookies publicitaires permettent à Google et à ses partenaires de vous proposer des annonces en fonction de vos visites sur GameLake et/ou sur d'autres sites internet. Vous pouvez désactiver la publicité personnalisée dans les [Paramètres des annonces](https://adssettings.google.com) de Google, et désactiver les cookies de certains fournisseurs tiers utilisés pour la publicité personnalisée sur [aboutads.info](https://www.aboutads.info/choices/) (en Europe, [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Qui d'autre traite les données",
        body: [
          "Le site est hébergé par Cloudflare, qui diffuse les pages et stocke la base de données. Comme tout hébergeur web, Cloudflare traite votre adresse IP pour diffuser le site et le protéger contre les attaques. Si vous acceptez les cookies de mesure d'audience, Google (Google Analytics) reçoit aussi vos pages vues et une adresse IP anonymisée, et agit comme notre sous-traitant ; les données peuvent être transférées hors de votre pays avec les garanties standard de Google. Selon le même choix, Ahrefs (Ahrefs Pte. Ltd., Singapour) compte pour nous les pages vues avec Ahrefs Web Analytics : il ne dépose aucun cookie et ne stocke rien sur votre appareil, reçoit l'adresse de la page, d'où vous venez et votre adresse IP (utilisée seulement pour déterminer votre pays, non conservée), et agit comme notre sous-traitant. En dehors de cela, nous ne partageons vos données avec personne d'autre.",
          "Sur les guides, Google (AdSense) et les partenaires publicitaires listés dans le message de consentement de Google reçoivent des données comme votre adresse IP et des informations sur votre appareil pour afficher et mesurer les annonces, comme expliqué dans \"Publicité sur les guides\".",
        ],
      },
      {
        heading: "Durée de conservation",
        body: [
          "Nous conservons votre profil, votre compte et vos scores jusqu'à ce que vous les supprimiez. Les joueurs invités qui n'ont pas joué depuis longtemps peuvent être supprimés. Les journaux de sécurité sont supprimés au bout de 24 heures.",
        ],
      },
      {
        heading: "Vos choix et vos droits",
        body: [
          "Vous pouvez changer de pseudo, vous déconnecter, ou supprimer votre compte et tous vos scores à tout moment depuis la page Mes jeux. Selon l'endroit où vous vivez, vous pouvez aussi avoir le droit d'accéder à vos données, de les rectifier, de les exporter ou de les supprimer, ou de vous opposer à leur utilisation ; écrivez à hello@gamelake.com et nous vous aiderons. Vous pouvez également adresser une réclamation à l'autorité de protection des données de votre pays (en France, la CNIL).",
        ],
      },
      {
        heading: "Enfants",
        body: [
          "GameLake est un site tout public et chacun peut jouer en tant qu'invité. Nous ne collectons pas sciemment d'informations personnelles auprès d'enfants de moins de 13 ans au-delà de ce qui est nécessaire au fonctionnement des jeux. Si vous pensez qu'un enfant a créé un compte, contactez-nous et nous le supprimerons.",
        ],
      },
      {
        heading: "Modifications",
        body: ["Si nous modifions la façon dont nous traitons les données, nous mettrons à jour cette page et la date indiquée en haut."],
      },
    ],
  },
  terms: {
    title: "Conditions d'utilisation",
    description: "Les règles simples pour utiliser GameLake : comptes et pseudos, fair-play, notre contenu, intégration de nos jeux, jeux proposés et modifications.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "Utiliser GameLake",
        body: [
          "GameLake est gratuit pour un usage de divertissement personnel. En jouant, vous acceptez les présentes conditions. Si vous ne les acceptez pas, merci de ne pas utiliser le site.",
        ],
      },
      {
        heading: "Comptes et pseudos",
        body: [
          "Gardez votre mot de passe pour vous : vous êtes responsable de ce qui se passe sur votre compte. Les pseudos apparaissent publiquement dans les classements : n'utilisez donc pas de noms offensants, qui usurpent l'identité de quelqu'un ou qui contiennent des informations personnelles. Nous pouvons modifier tout pseudo ou supprimer tout compte qui enfreint ces règles.",
        ],
      },
      {
        heading: "Jouez fair-play",
        body: [
          "Ne trichez pas, n'utilisez pas de bots ni de scripts, ne soumettez pas de faux scores et n'essayez pas de casser ou de surcharger le site, ni d'y accéder sans autorisation. Nous pouvons supprimer les scores et suspendre les joueurs qui le font.",
        ],
      },
      {
        heading: "Chat",
        body: [
          "Restez courtois. Pas d'insultes, de haine, de propos sexuels, de menaces, de spam ni de publicité, et ne demandez ni ne partagez jamais d'informations personnelles (vrais noms, adresses, numéros, réseaux sociaux ou autres applications). N'essayez pas de contourner le filtre.",
          "Les messages qui enfreignent ces règles sont bloqués automatiquement, et les répéter vous met en sourdine : 2 en 10 minutes, une heure ; un troisième dans la journée, 24 heures. Les signalements de 2 personnes vous mettent en sourdine jusqu'à notre vérification. Nous pouvons avertir, mettre en sourdine ou bannir quiconque du chat, ou fermer son compte ; 3 avertissements ou mises en sourdine confirmés en un an entraînent un bannissement du chat de 7 jours. Vous pouvez faire appel une fois depuis le chat. Créer un nouveau compte pour contourner un bannissement est interdit : les nouveaux comptes qui discutent depuis le réseau d'un joueur banni sont mis en attente jusqu'à notre vérification.",
        ],
      },
      {
        heading: "Notre contenu",
        body: [
          "Les jeux, illustrations, personnages (dont Hops), textes et code de GameLake appartiennent à GameLake. Vous pouvez librement partager des liens et des captures d'écran, mais merci de ne pas copier ni republier les jeux ou les illustrations.",
        ],
      },
      {
        heading: "Intégrer nos jeux",
        body: [
          "Vous pouvez intégrer gratuitement les jeux de GameLake à votre site avec le code du bouton Intégrer ou de la page Développeurs. Laissez le cadre, la barre GameLake et le lien de crédit tels quels : ne les rognez pas, ne les couvrez pas, ne les masquez pas, ne présentez pas les jeux comme les vôtres et ne les intégrez pas sur des sites au contenu illégal, adulte, haineux ou de jeux d'argent. L'intégration ne vous donne aucun autre droit sur les jeux. Nous pouvons désactiver l'intégration sur les sites qui enfreignent ces règles (le jeu est alors remplacé par un lien pour y jouer sur GameLake), et modifier ou retirer des jeux à tout moment.",
        ],
      },
      {
        heading: "Jeux proposés",
        body: [
          "Si vous nous envoyez un jeu, vous gardez vos droits d'auteur. Vous accordez à GameLake une licence gratuite, non exclusive et mondiale pour héberger, adapter, traduire et présenter le jeu avec la marque GameLake, y compris intégré sur d'autres sites, et vous confirmez détenir les droits sur tout ce qu'il contient. En échange, nous vous créditons avec votre nom et un lien sur la page du jeu et dans nos crédits. Nous ne payons pas les jeux proposés et ne sommes pas tenus de publier un jeu. Nous relisons et reconstruisons nous-mêmes les jeux acceptés ; le code envoyé ne tourne jamais sur GameLake sans examen.",
        ],
      },
      {
        heading: "Aucune garantie",
        body: [
          "Nous faisons tout notre possible pour que GameLake fonctionne correctement, mais le site est fourni en l'état, sans garantie. La progression enregistrée uniquement sur votre appareil peut être perdue si les données de votre navigateur sont effacées. Dans la mesure permise par la loi, GameLake n'est pas responsable des pertes résultant de l'utilisation du site.",
        ],
      },
      {
        heading: "Modifications",
        body: [
          "Nous pouvons mettre à jour les jeux et les présentes conditions de temps en temps. La date indiquée en haut correspond à la dernière version. Des questions ? Écrivez à hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default fr;
