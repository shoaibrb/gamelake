/** Mots fléchés : mots courts et leurs définitions, en plus de la banque des mots croisés. MOT|définition, sans accents. */
const bank = `
AU|À le, contracté
DU|De le, contracté
IL|Pronom masculin
ELLE|Pronom féminin
ON|Pronom indéfini
NI|Ni l'un ...
OR|Métal jaune précieux
OS|Le chien le ronge
RI|A trouvé ça drôle
VU|Aperçu
LU|Parcouru des yeux
SU|Connu
BU|A pris à boire
EU|Possédé
NU|Sans vêtement
MI|Note de musique
RE|Note après do
LA|Note de musique
SI|Note avant do
DO|Première note
SOL|Note ou terre
FA|Note de musique
UN|Premier nombre
DE|Cube à six faces
ET|Conjonction d'addition
OU|Conjonction de choix
TU|Toi, en sujet
TA|Ton, au féminin
TE|Toi, complément
SE|Pronom réfléchi
CE|Celui-ci
CA|Cela, familier
CI|Ici, abrégé
NE|Avant pas
LE|Article masculin
LES|Article pluriel
UNE|Article féminin
DES|Article pluriel indéfini
AN|Douze mois
AIR|On le respire
ART|Peinture ou sculpture
AMI|Copain
AME|Esprit
ANE|Il porte des sacs et brait
ARC|Archer s'en sert
BAC|Examen de fin de lycée
BAL|Soirée dansante
BAS|Contraire de haut
BEC|Bouche d'oiseau
BLE|Il donne la farine
BOA|Grand serpent
BOL|Récipient du petit déjeuner
BUT|Objectif ou goal
CAP|Pointe de terre ou direction
COL|Passage en montagne
COU|Entre la tête et le corps
CRI|Son très fort
CRU|Pas cuit
DIX|Deux fois cinq
DOS|Arrière du corps
EAU|Liquide de la vie
ECU|Bouclier ou vieille pièce
ELU|Choisi au vote
ERE|Longue époque
ETE|Saison chaude
EPI|Tête du blé
FEE|Elle a une baguette magique
FER|Métal gris
FIL|Pour coudre
FIN|Le bout
FOU|Pièce d'échecs
GEL|Glace sur les vitres
GUI|Plante de l'hiver
HIC|Petit problème
ILE|Terre entourée d'eau
LAC|Étendue d'eau douce
LIT|On y dort
LOI|Règle votée
LUI|Pronom
MAI|Cinquième mois
MAL|Contraire de bien
MER|Grande étendue salée
MIE|Intérieur du pain
MUR|Il soutient le toit
NEZ|Il sent les odeurs
NID|Maison d'oiseau
NOM|Prénom et ...
NUL|Sans valeur
OIE|Elle cacarde
OUI|Contraire de non
PAS|Mouvement du pied
PEU|Pas beaucoup
PIN|Arbre à aiguilles
PLI|Marque dans un tissu
POT|Pour les fleurs
PRE|Champ d'herbe
PUR|Sans mélange
RAT|Gros rongeur
RIZ|Céréale d'Asie
ROI|Il porte la couronne
RUE|Elle a des maisons
SAC|À dos ou à main
SEL|Il donne du goût
SKI|Sport de neige
SOU|Ancienne petite pièce
SUD|Point cardinal
TAS|Pile
THE|Infusion de feuilles
TOI|Pas moi
TOT|De bonne heure
TRI|Classement
VAL|Petite vallée
VER|Il vit dans la terre
VIE|Existence
VUE|Panorama
ZOO|Parc aux animaux
AIDE|Coup de main
AILE|Sert à voler
AIME|Adore
AMER|Contraire de sucré
ANGE|Il a des ailes au ciel
ARME|Épée ou arc
AUBE|Lever du jour
AVIS|Opinion
BAIN|Dans la baignoire
BOIS|Matière de l'arbre
BOUE|Terre mouillée
BRAS|Membre du haut
CAGE|Prison d'oiseau
CAVE|Sous la maison
CERF|Animal aux bois
CHAT|Il miaule
CIEL|Il est bleu le jour
CLOU|On le frappe au marteau
COIN|Angle
CRIN|Poil de cheval
DAME|Pièce d'échecs
DENT|Dans la bouche
DOUX|Pas rugueux
DUNE|Colline de sable
ECHO|Son qui revient
EPEE|Arme du chevalier
ETOILE|Elle brille la nuit
FETE|Anniversaire, par exemple
FEUX|Lumières rouges et vertes
FOIN|Herbe séchée
FOUR|On y cuit le pain
GANT|Pour la main
GARE|Où l'on prend le train
GLAS|Cloche triste
GOUT|Un des cinq sens
GRAS|Contraire de maigre
GRIS|Couleur de la souris
HALL|Entrée de l'hôtel
HIER|Le jour d'avant
HIVER|Saison froide
IDEE|Pensée
JADE|Pierre verte
JEUX|Parties
JOUE|Partie du visage
JOUR|Contraire de nuit
JUPE|Vêtement de femme
LAIT|Boisson de la vache
LAME|Partie du couteau
LIEU|Endroit
LION|Roi des animaux
LIRE|Parcourir un livre
LOUP|Il hurle à la lune
LUNE|Elle brille la nuit
MAIN|Cinq doigts
MAIS|Céréale ou pourtant
MERE|Maman
MIEL|Fait par l'abeille
MODE|Tendance
MOTO|Deux-roues à moteur
MOUE|Grimace
NAGE|Crawl ou brasse
NEIGE|Elle tombe en hiver
NOIR|Couleur de la nuit
NUIT|Quand il fait noir
ONDE|Vague
OURS|Il hiberne
PAGE|Feuille de livre
PAIN|Baguette, par exemple
PARC|Jardin public
PATE|Pour les spaghettis
PEAU|Elle couvre le corps
PERE|Papa
PIED|Au bout de la jambe
PLAT|Sans relief
PONT|Il traverse la rivière
PORT|Abri des bateaux
PURE|Sans tache
RAME|Pour avancer en barque
RAVI|Très content
REVE|Pendant le sommeil
RIRE|Éclat de joie
ROBE|Vêtement long
ROSE|Fleur à épines
ROUE|Elle tourne
SAGE|Calme
SAUT|Bond
SOIR|Fin de journée
SOLEIL|Étoile du jour
SOUPE|Potage
TAPIS|Sur le sol
TARD|Pas tôt
TETE|En haut du corps
TOIT|Sur la maison
TOUR|Château ou pièce d'échecs
TRAIN|Il roule sur des rails
URNE|Pour voter
VASE|Pour les fleurs
VENT|Air qui souffle
VERT|Couleur de l'herbe
VOIE|Chemin
VOILE|Elle gonfle au vent
VAGUE|Déferle sur la plage
GREVE|Rivage de sable
ZERO|Rien
ARENE|Lieu de combat
ASTRE|Corps céleste
AVION|Il vole
BALAI|Pour nettoyer
BARBE|Poils du menton
BLANC|Couleur de la neige
BOIRE|Avaler un liquide
CANNE|Aide à marcher
CIRQUE|Clowns et acrobates
CLAIR|Lumineux
DANSE|Valse ou tango
DOIGT|Il y en a cinq par main
ECOLE|On y apprend
ENVIE|Désir
FLEUR|Elle éclot
FORET|Plein d'arbres
FRUIT|Pomme ou poire
GLACE|Eau gelée
HERBE|Elle pousse au jardin
IVOIRE|Défense d'éléphant
JAUNE|Couleur du citron
LIVRE|On le lit
LOUPE|Elle grossit
MONDE|Planète et ses gens
NEUF|Tout nouveau
OCEAN|Très grande mer
OMBRE|Elle suit le corps
ORAGE|Pluie et tonnerre
PLAGE|Sable et mer
PLUIE|Elle mouille
POMME|Fruit rouge ou vert
RADIO|Elle diffuse la musique
SABLE|Il y en a à la plage
SALLE|Grande pièce
SUCRE|Il rend doux
TABLE|Meuble pour manger
TIGRE|Grand félin rayé
VALSE|Danse à trois temps
VILLE|Plus grande qu'un village
VOLER|Comme l'oiseau
`;
export default bank;
