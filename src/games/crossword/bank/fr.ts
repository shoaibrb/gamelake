/** Banque de mots croisés en français : « MOT|indice » par ligne (sans accents ni cédille, comme dans les grilles). */
const bank = `
ABEILLE|Elle fait le miel
ARBRE|Il a un tronc et des branches
ARC|Il lance des flèches
ARGENT|Métal brillant ou monnaie
ASSIETTE|On y sert le repas
AUTOMNE|Saison des feuilles mortes
AVION|Il vole avec des passagers
BAGUE|Bijou pour le doigt
BALEINE|Plus grand mammifère marin
BALLON|On le gonfle d'air
BANANE|Fruit jaune et allongé
BANC|Long siège du parc
BATEAU|Il navigue sur l'eau
BEURRE|On l'étale sur le pain
BISCUIT|Gâteau sec et croquant
BOUGIE|Elle éclaire avec une mèche
BOUTEILLE|On y met de l'eau
BOUTON|Il ferme la chemise
BROSSE|Pour les cheveux ou les dents
CACTUS|Plante piquante du désert
CAFE|Boisson noire du matin
CAHIER|On y écrit ses leçons
CAMION|Gros véhicule de livraison
CANARD|Il fait coin-coin
CAROTTE|Le lapin l'adore
CARTE|Elle montre le chemin
CASQUE|Il protège la tête
CERF|Animal aux bois
CERISE|Petit fruit rouge à noyau
CHAISE|Siège avec un dossier
CHAMPIGNON|Il pousse en forêt après la pluie
CHAPEAU|On le porte sur la tête
CHAT|Il miaule
CHATEAU|Demeure du roi
CHAUSSETTE|Elle va dans la chaussure
CHEMINEE|La fumée y monte
CHEVAL|Il galope
CHIEN|Il aboie
CIEL|Il est bleu quand il fait beau
CIRQUE|Spectacle avec des clowns
CLE|Elle ouvre la porte
CLOCHE|Elle sonne en haut de l'église
CLOWN|Il fait rire au cirque
COCHON|Animal rose de la ferme
COEUR|Il bat dans la poitrine
COQUILLAGE|Trésor ramassé sur la plage
CORDE|Elle sert à attacher
COURONNE|Elle orne la tête du roi
CRAYON|On écrit et on dessine avec
CUILLERE|Pour manger la soupe
CUISINE|On y prépare les repas
DAUPHIN|Mammifère marin très malin
DENT|On la brosse chaque jour
DESERT|Terre sèche et sableuse
DIAMANT|La pierre la plus dure
DOIGT|Il y en a cinq par main
DRAGON|Monstre qui crache du feu
EAU|Elle coule du robinet
ECHELLE|Pour grimper
ECOLE|On y apprend
ECUREUIL|Il cache des noisettes
EPEE|Arme du chevalier
ETOILE|Elle brille la nuit
FARINE|Poudre pour le pain
FEE|Être magique avec des ailes
FENETRE|Ouverture vitrée
FERME|On y élève des animaux
FEU|Il brûle et réchauffe
FLEUR|La rose en est une
FLEUVE|Il se jette dans la mer
FLUTE|Instrument à vent
FORET|Beaucoup d'arbres ensemble
FOURCHETTE|Couvert à dents
FOURMI|Petit insecte travailleur
FRAISE|Fruit rouge du printemps
FROMAGE|La souris l'adore
FUSEE|Elle part dans l'espace
GANT|Il réchauffe la main
GATEAU|On le mange à l'anniversaire
GIRAFE|Animal au long cou
GLACE|Dessert froid de l'été
GOMME|Elle efface
GRENOUILLE|Elle coasse dans la mare
GUITARE|Instrument à six cordes
HARPE|Instrument des anges
HERISSON|Petit animal à piquants
HIBOU|Oiseau de nuit
HIVER|Saison la plus froide
HORLOGE|Elle donne l'heure
ILE|Terre entourée d'eau
IGLOO|Maison de glace
INSECTE|Il a six pattes
JARDIN|On y fait pousser des fleurs
JUPE|Vêtement qui part de la taille
LAC|Eau entourée de terre
LAIT|Boisson blanche de la vache
LAMPE|Elle éclaire la pièce
LAPIN|Il a de longues oreilles
LIT|Meuble pour dormir
LIVRE|On le lit
LOUP|Il hurle à la lune
LUNE|Elle brille la nuit
LUNETTES|Elles aident à mieux voir
MAISON|On y habite
MANTEAU|Il tient chaud l'hiver
MARTEAU|Il enfonce les clous
MER|Grande étendue d'eau salée
MIEL|Les abeilles le fabriquent
MIROIR|Il montre ton reflet
MONTAGNE|Très haute colline
MOUTON|Il donne de la laine
MUSEE|On y voit des œuvres d'art
NEIGE|Flocons blancs de l'hiver
NID|Maison de l'oiseau
NOEL|Fête du 25 décembre
NOIX|Fruit sec ridé
NUAGE|Coton blanc du ciel
OCEAN|Mer immense
OEIL|Il sert à voir
OEUF|La poule le pond
OISEAU|Il vole avec des plumes
OLIVE|Petit fruit pour l'huile
OMBRE|Forme noire au soleil
ORANGE|Fruit et couleur
OREILLE|Elle sert à entendre
OURS|Gros animal qui hiberne
PAIN|On l'achète à la boulangerie
PALAIS|Demeure royale
PANDA|Ours qui mange du bambou
PAPILLON|Insecte aux ailes colorées
PARAPLUIE|Il protège de la pluie
PECHE|Fruit à la peau douce
PELLE|Pour creuser le sable
PHARE|Tour qui guide les bateaux
PIANO|Touches noires et blanches
PIERRE|Morceau de roche
PINGOUIN|Oiseau noir et blanc des glaces
PIRATE|Voleur des mers
PISCINE|On y nage l'été
PLAGE|Sable au bord de la mer
PLANETE|La Terre en est une
PLUME|Elle couvre l'oiseau
POIRE|Fruit en forme de cloche
POISSON|Il nage avec des nageoires
POMME|Fruit rouge ou vert
PONT|Il traverse la rivière
PORTE|On l'ouvre pour entrer
POULE|Elle pond des œufs
PRINTEMPS|Saison des fleurs
PUZZLE|Jeu de pièces à assembler
RADIO|Elle diffuse de la musique
RAISIN|Fruit qui pousse en grappes
REINE|Épouse du roi
RENARD|Animal rusé à la queue rousse
REQUIN|Poisson aux dents pointues
RIVIERE|Cours d'eau
ROBOT|Machine qui imite l'humain
ROSE|Fleur à épines
ROUE|Elle tourne sous la voiture
SABLE|Il couvre la plage
SAC|On le porte à l'épaule
SALADE|Bol de feuilles vertes
SAPIN|Arbre de Noël
SAVON|Il fait de la mousse
SEL|Assaisonnement blanc
SERPENT|Reptile sans pattes
SINGE|Il adore les bananes
SOLEIL|Étoile qui nous éclaire
SOUPE|Plat chaud à la cuillère
SOURIS|Petit rongeur
STYLO|Il écrit à l'encre
TABLE|On y mange
TAMBOUR|On le frappe avec des baguettes
TASSE|Pour le café
TELEPHONE|Il sert à appeler
TENTE|Abri de camping
TERRE|Notre planète
TIGRE|Grand félin rayé
TOIT|Le haut de la maison
TOMATE|Rouge dans la salade
TORTUE|Reptile à carapace
TRAIN|Il roule sur des rails
TRESOR|Coffre du pirate
TROMPETTE|Instrument en cuivre
TULIPE|Fleur de Hollande
TUNNEL|Il passe sous la montagne
VACHE|Elle donne du lait
VALISE|On y met ses habits en voyage
VALLEE|Terre entre les montagnes
VASE|On y met des fleurs
VELO|Deux roues et des pédales
VENT|Air qui souffle
VERRE|On y boit
VIOLON|Instrument joué avec un archet
VOLCAN|Montagne qui crache de la lave
ZEBRE|Cheval rayé d'Afrique
`;

export default bank;
