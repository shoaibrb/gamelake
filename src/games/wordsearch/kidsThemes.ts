import type { Locale } from "@/lib/i18n";
import type { Theme } from "./words";

/**
 * Themes for Word Search for Kids: short, everyday words a young reader knows, each with a picture
 * (shown next to the word in the list). Same spelling rules as words.ts: uppercase, ES keeps Ñ,
 * PT keeps Ç, TR and DE keep their letters (ß → SS), FR drops accents. 3 to 8 letters, so every
 * word fits the 8 × 8 grid (themes with five or more words of up to 6 letters also come up on the 6 × 6
 * one, see `smallGridThemes`). No word sits inside
 * another word of the same theme (it would turn up twice in the grid).
 */
type Pic = [word: string, pic: string];
type KidsTheme = { id: string; name: string; words: Pic[] };

const raw: Record<Locale, KidsTheme[]> = {
  en: [
    { id: "pets", name: "Pets", words: [["CAT", "🐱"], ["DOG", "🐶"], ["FISH", "🐟"], ["BIRD", "🐦"], ["RABBIT", "🐰"], ["MOUSE", "🐭"], ["TURTLE", "🐢"], ["PONY", "🐴"], ["PARROT", "🦜"], ["HAMSTER", "🐹"]] },
    { id: "farm", name: "On the farm", words: [["COW", "🐮"], ["TURKEY", "🦃"], ["HEN", "🐔"], ["SHEEP", "🐑"], ["GOAT", "🐐"], ["DUCK", "🦆"], ["HORSE", "🐴"], ["EGG", "🥚"], ["CORN", "🌽"], ["TRACTOR", "🚜"]] },
    { id: "zoo", name: "At the zoo", words: [["LION", "🦁"], ["TIGER", "🐯"], ["BEAR", "🐻"], ["MONKEY", "🐵"], ["ZEBRA", "🦓"], ["PANDA", "🐼"], ["FOX", "🦊"], ["WOLF", "🐺"], ["OWL", "🦉"], ["SNAKE", "🐍"]] },
    { id: "sea", name: "In the sea", words: [["WHALE", "🐳"], ["CRAB", "🦀"], ["SHARK", "🦈"], ["SEAL", "🦭"], ["OCTOPUS", "🐙"], ["SHELL", "🐚"], ["BOAT", "⛵"], ["WAVE", "🌊"], ["DOLPHIN", "🐬"], ["FISH", "🐟"]] },
    { id: "fruit", name: "Fruit", words: [["APPLE", "🍎"], ["PEAR", "🍐"], ["GRAPE", "🍇"], ["LEMON", "🍋"], ["MELON", "🍈"], ["KIWI", "🥝"], ["BANANA", "🍌"], ["CHERRY", "🍒"], ["PEACH", "🍑"], ["MANGO", "🥭"]] },
    { id: "food", name: "Yummy food", words: [["CAKE", "🎂"], ["PIZZA", "🍕"], ["BREAD", "🍞"], ["MILK", "🥛"], ["EGG", "🥚"], ["RICE", "🍚"], ["SOUP", "🍲"], ["CHEESE", "🧀"], ["COOKIE", "🍪"], ["HONEY", "🍯"]] },
    { id: "toys", name: "Toys", words: [["BALL", "⚽"], ["KITE", "🪁"], ["DRUM", "🥁"], ["TEDDY", "🧸"], ["ROBOT", "🤖"], ["TRAIN", "🚂"], ["PUZZLE", "🧩"], ["DICE", "🎲"], ["SKATES", "🛼"], ["BLOCKS", "🧱"]] },
    { id: "colors", name: "Colours", words: [["RED", "🔴"], ["BLUE", "🔵"], ["GREEN", "🟢"], ["YELLOW", "🟡"], ["PINK", "💗"], ["PURPLE", "🟣"], ["ORANGE", "🟠"], ["BROWN", "🟤"], ["BLACK", "⚫"], ["WHITE", "⚪"]] },
    { id: "bugs", name: "Bugs", words: [["ANT", "🐜"], ["BEE", "🐝"], ["SNAIL", "🐌"], ["SPIDER", "🕷️"], ["WORM", "🪱"], ["FLY", "🪰"], ["CRICKET", "🦗"], ["LADYBUG", "🐞"], ["MOSQUITO", "🦟"]] },
    { id: "sky", name: "In the sky", words: [["SUN", "☀️"], ["MOON", "🌙"], ["STAR", "⭐"], ["CLOUD", "☁️"], ["COMET", "☄️"], ["SNOW", "❄️"], ["WIND", "🌬️"], ["RAINBOW", "🌈"], ["STORM", "⛈️"], ["PLANET", "🪐"]] },
    { id: "go", name: "Things that go", words: [["CAR", "🚗"], ["BUS", "🚌"], ["BIKE", "🚲"], ["TRAIN", "🚆"], ["PLANE", "✈️"], ["BOAT", "⛵"], ["TRUCK", "🚚"], ["ROCKET", "🚀"], ["TAXI", "🚕"], ["SHIP", "🚢"]] },
  ],
  es: [
    { id: "pets", name: "Mascotas", words: [["GATO", "🐱"], ["PERRO", "🐶"], ["PEZ", "🐟"], ["PAJARO", "🐦"], ["CONEJO", "🐰"], ["RATON", "🐭"], ["TORTUGA", "🐢"], ["PONI", "🐴"], ["LORO", "🦜"], ["HAMSTER", "🐹"]] },
    { id: "farm", name: "La granja", words: [["VACA", "🐮"], ["PAVO", "🦃"], ["GALLINA", "🐔"], ["OVEJA", "🐑"], ["CABRA", "🐐"], ["PATO", "🦆"], ["CABALLO", "🐴"], ["HUEVO", "🥚"], ["MAIZ", "🌽"], ["TRACTOR", "🚜"]] },
    { id: "zoo", name: "En el zoo", words: [["LEON", "🦁"], ["TIGRE", "🐯"], ["OSO", "🐻"], ["MONO", "🐵"], ["CEBRA", "🦓"], ["PANDA", "🐼"], ["ZORRO", "🦊"], ["LOBO", "🐺"], ["BUHO", "🦉"], ["CULEBRA", "🐍"]] },
    { id: "sea", name: "En el mar", words: [["BALLENA", "🐳"], ["CANGREJO", "🦀"], ["TIBURON", "🦈"], ["FOCA", "🦭"], ["PULPO", "🐙"], ["CONCHA", "🐚"], ["BARCO", "⛵"], ["OLA", "🌊"], ["DELFIN", "🐬"], ["PEZ", "🐟"]] },
    { id: "fruit", name: "Frutas", words: [["MANZANA", "🍎"], ["PERA", "🍐"], ["UVA", "🍇"], ["LIMON", "🍋"], ["MELON", "🍈"], ["KIWI", "🥝"], ["PLATANO", "🍌"], ["CEREZA", "🍒"], ["FRESA", "🍓"], ["PIÑA", "🍍"]] },
    { id: "food", name: "Comida rica", words: [["TARTA", "🎂"], ["PIZZA", "🍕"], ["PAN", "🍞"], ["LECHE", "🥛"], ["HUEVO", "🥚"], ["ARROZ", "🍚"], ["SOPA", "🍲"], ["QUESO", "🧀"], ["GALLETA", "🍪"], ["MIEL", "🍯"]] },
    { id: "toys", name: "Juguetes", words: [["PELOTA", "⚽"], ["COMETA", "🪁"], ["TAMBOR", "🥁"], ["OSITO", "🧸"], ["ROBOT", "🤖"], ["TREN", "🚂"], ["PUZLE", "🧩"], ["GLOBO", "🎈"], ["DADO", "🎲"], ["PATINES", "🛼"]] },
    { id: "colors", name: "Colores", words: [["ROJO", "🔴"], ["AZUL", "🔵"], ["VERDE", "🟢"], ["AMARILLO", "🟡"], ["ROSA", "💗"], ["MORADO", "🟣"], ["NARANJA", "🟠"], ["MARRON", "🟤"], ["NEGRO", "⚫"], ["BLANCO", "⚪"]] },
    { id: "bugs", name: "Bichos", words: [["HORMIGA", "🐜"], ["ABEJA", "🐝"], ["ORUGA", "🐛"], ["CARACOL", "🐌"], ["ARAÑA", "🕷️"], ["GUSANO", "🪱"], ["MOSCA", "🪰"], ["GRILLO", "🦗"], ["MARIPOSA", "🦋"]] },
    { id: "sky", name: "En el cielo", words: [["SOL", "☀️"], ["LUNA", "🌙"], ["ESTRELLA", "⭐"], ["NUBE", "☁️"], ["LLUVIA", "🌧️"], ["NIEVE", "❄️"], ["VIENTO", "🌬️"], ["ARCOIRIS", "🌈"], ["RAYO", "⚡"], ["PLANETA", "🪐"]] },
    { id: "go", name: "Transportes", words: [["COCHE", "🚗"], ["BUS", "🚌"], ["BICI", "🚲"], ["TREN", "🚆"], ["AVION", "✈️"], ["BARCO", "⛵"], ["CAMION", "🚚"], ["COHETE", "🚀"], ["TAXI", "🚕"], ["MOTO", "🏍️"]] },
  ],
  pt: [
    { id: "pets", name: "Bichinhos", words: [["GATO", "🐱"], ["CACHORRO", "🐶"], ["PEIXE", "🐟"], ["PASSARO", "🐦"], ["COELHO", "🐰"], ["RATO", "🐭"], ["HAMSTER", "🐹"], ["PAPAGAIO", "🦜"], ["PONEI", "🐴"]] },
    { id: "farm", name: "Na fazenda", words: [["VACA", "🐮"], ["PERU", "🦃"], ["GALINHA", "🐔"], ["OVELHA", "🐑"], ["CABRA", "🐐"], ["PATO", "🦆"], ["CAVALO", "🐴"], ["OVO", "🥚"], ["MILHO", "🌽"], ["TRATOR", "🚜"]] },
    { id: "zoo", name: "No zoológico", words: [["LEAO", "🦁"], ["TIGRE", "🐯"], ["URSO", "🐻"], ["MACACO", "🐵"], ["ZEBRA", "🦓"], ["PANDA", "🐼"], ["RAPOSA", "🦊"], ["LOBO", "🐺"], ["CORUJA", "🦉"], ["COBRA", "🐍"]] },
    { id: "sea", name: "No mar", words: [["BALEIA", "🐳"], ["SIRI", "🦀"], ["TUBARAO", "🦈"], ["FOCA", "🦭"], ["POLVO", "🐙"], ["CONCHA", "🐚"], ["BARCO", "⛵"], ["ONDA", "🌊"], ["GOLFINHO", "🐬"], ["PEIXE", "🐟"]] },
    { id: "fruit", name: "Frutas", words: [["MAÇA", "🍎"], ["PERA", "🍐"], ["UVA", "🍇"], ["LIMAO", "🍋"], ["MELAO", "🍈"], ["KIWI", "🥝"], ["BANANA", "🍌"], ["CEREJA", "🍒"], ["MORANGO", "🍓"], ["ABACAXI", "🍍"]] },
    { id: "food", name: "Comidinhas", words: [["BOLO", "🎂"], ["PIZZA", "🍕"], ["PAO", "🍞"], ["LEITE", "🥛"], ["OVO", "🥚"], ["ARROZ", "🍚"], ["SOPA", "🍲"], ["QUEIJO", "🧀"], ["BISCOITO", "🍪"], ["MEL", "🍯"]] },
    { id: "toys", name: "Brinquedos", words: [["BOLA", "⚽"], ["PIPA", "🪁"], ["TAMBOR", "🥁"], ["URSINHO", "🧸"], ["ROBO", "🤖"], ["TREM", "🚂"], ["BALAO", "🎈"], ["DADO", "🎲"], ["PATINS", "🛼"], ["BLOCOS", "🧱"]] },
    { id: "colors", name: "Cores", words: [["VERMELHO", "🔴"], ["AZUL", "🔵"], ["VERDE", "🟢"], ["AMARELO", "🟡"], ["ROSA", "💗"], ["ROXO", "🟣"], ["LARANJA", "🟠"], ["MARROM", "🟤"], ["PRETO", "⚫"], ["BRANCO", "⚪"]] },
    { id: "bugs", name: "Insetos", words: [["FORMIGA", "🐜"], ["ABELHA", "🐝"], ["LAGARTA", "🐛"], ["CARACOL", "🐌"], ["ARANHA", "🕷️"], ["MINHOCA", "🪱"], ["MOSCA", "🪰"], ["GRILO", "🦗"], ["JOANINHA", "🐞"]] },
    { id: "sky", name: "No céu", words: [["SOL", "☀️"], ["LUA", "🌙"], ["ESTRELA", "⭐"], ["NUVEM", "☁️"], ["CHUVA", "🌧️"], ["NEVE", "❄️"], ["VENTO", "🌬️"], ["ARCOIRIS", "🌈"], ["RAIO", "⚡"], ["PLANETA", "🪐"]] },
    { id: "go", name: "Transportes", words: [["CARRO", "🚗"], ["ONIBUS", "🚌"], ["MOTO", "🏍️"], ["TREM", "🚆"], ["AVIAO", "✈️"], ["BARCO", "⛵"], ["CAMINHAO", "🚚"], ["FOGUETE", "🚀"], ["TAXI", "🚕"], ["NAVIO", "🚢"]] },
  ],
  tr: [
    { id: "pets", name: "Evcil hayvanlar", words: [["KEDİ", "🐱"], ["KÖPEK", "🐶"], ["BALIK", "🐟"], ["KUŞ", "🐦"], ["TAVŞAN", "🐰"], ["FARE", "🐭"], ["HAMSTER", "🐹"], ["PAPAĞAN", "🦜"], ["MİDİLLİ", "🐴"]] },
    { id: "farm", name: "Çiftlikte", words: [["İNEK", "🐮"], ["TAVUK", "🐔"], ["KOYUN", "🐑"], ["KEÇİ", "🐐"], ["ÖRDEK", "🦆"], ["HOROZ", "🐓"], ["YUMURTA", "🥚"], ["MISIR", "🌽"], ["TRAKTÖR", "🚜"]] },
    { id: "zoo", name: "Hayvanat bahçesi", words: [["ASLAN", "🦁"], ["KAPLAN", "🐯"], ["AYI", "🐻"], ["MAYMUN", "🐵"], ["ZEBRA", "🦓"], ["PANDA", "🐼"], ["TİLKİ", "🦊"], ["KURT", "🐺"], ["BAYKUŞ", "🦉"], ["YILAN", "🐍"]] },
    { id: "sea", name: "Denizde", words: [["BALİNA", "🐳"], ["YENGEÇ", "🦀"], ["FOK", "🦭"], ["AHTAPOT", "🐙"], ["KABUK", "🐚"], ["TEKNE", "⛵"], ["DALGA", "🌊"], ["YUNUS", "🐬"], ["BALIK", "🐟"], ["GEMİ", "🚢"]] },
    { id: "fruit", name: "Meyveler", words: [["ELMA", "🍎"], ["ARMUT", "🍐"], ["ÜZÜM", "🍇"], ["LİMON", "🍋"], ["KAVUN", "🍈"], ["KİVİ", "🥝"], ["MUZ", "🍌"], ["KİRAZ", "🍒"], ["ÇİLEK", "🍓"], ["ANANAS", "🍍"]] },
    { id: "food", name: "Lezzetler", words: [["PASTA", "🎂"], ["PİZZA", "🍕"], ["EKMEK", "🍞"], ["SÜT", "🥛"], ["YUMURTA", "🥚"], ["PİLAV", "🍚"], ["ÇORBA", "🍲"], ["PEYNİR", "🧀"], ["KURABİYE", "🍪"], ["BAL", "🍯"]] },
    { id: "toys", name: "Oyuncaklar", words: [["TOP", "⚽"], ["UÇURTMA", "🪁"], ["DAVUL", "🥁"], ["AYICIK", "🧸"], ["ROBOT", "🤖"], ["TREN", "🚂"], ["BALON", "🎈"], ["ZAR", "🎲"], ["PATEN", "🛼"], ["YAPBOZ", "🧩"]] },
    { id: "colors", name: "Renkler", words: [["KIRMIZI", "🔴"], ["MAVİ", "🔵"], ["YEŞİL", "🟢"], ["SARI", "🟡"], ["PEMBE", "💗"], ["MOR", "🟣"], ["TURUNCU", "🟠"], ["SİYAH", "⚫"], ["BEYAZ", "⚪"]] },
    { id: "bugs", name: "Böcekler", words: [["ARI", "🐝"], ["TIRTIL", "🐛"], ["BÖCEK", "🪲"], ["ÖRÜMCEK", "🕷️"], ["SOLUCAN", "🪱"], ["SİNEK", "🪰"], ["KELEBEK", "🦋"], ["ÇEKİRGE", "🦗"]] },
    { id: "sky", name: "Gökyüzü", words: [["GÜNEŞ", "☀️"], ["YILDIZ", "⭐"], ["BULUT", "☁️"], ["YAĞMUR", "🌧️"], ["KAR", "❄️"], ["RÜZGAR", "🌬️"], ["ŞİMŞEK", "⚡"], ["GEZEGEN", "🪐"], ["HİLAL", "🌙"]] },
    { id: "go", name: "Taşıtlar", words: [["ARABA", "🚗"], ["OTOBÜS", "🚌"], ["BİSİKLET", "🚲"], ["TREN", "🚆"], ["UÇAK", "✈️"], ["GEMİ", "🚢"], ["KAMYON", "🚚"], ["ROKET", "🚀"], ["TAKSİ", "🚕"], ["MOTOR", "🏍️"]] },
  ],
  fr: [
    { id: "pets", name: "Animaux de compagnie", words: [["CHAT", "🐱"], ["CHIEN", "🐶"], ["POISSON", "🐟"], ["OISEAU", "🐦"], ["LAPIN", "🐰"], ["SOURIS", "🐭"], ["TORTUE", "🐢"], ["PONEY", "🐴"], ["HAMSTER", "🐹"]] },
    { id: "farm", name: "À la ferme", words: [["VACHE", "🐮"], ["DINDON", "🦃"], ["POULE", "🐔"], ["MOUTON", "🐑"], ["CHEVRE", "🐐"], ["CANARD", "🦆"], ["CHEVAL", "🐴"], ["OEUF", "🥚"], ["MAIS", "🌽"], ["TRACTEUR", "🚜"]] },
    { id: "zoo", name: "Au zoo", words: [["LION", "🦁"], ["TIGRE", "🐯"], ["OURS", "🐻"], ["SINGE", "🐵"], ["ZEBRE", "🦓"], ["PANDA", "🐼"], ["RENARD", "🦊"], ["LOUP", "🐺"], ["HIBOU", "🦉"], ["SERPENT", "🐍"]] },
    { id: "sea", name: "Dans la mer", words: [["BALEINE", "🐳"], ["CRABE", "🦀"], ["REQUIN", "🦈"], ["PHOQUE", "🦭"], ["PIEUVRE", "🐙"], ["BATEAU", "⛵"], ["VAGUE", "🌊"], ["DAUPHIN", "🐬"], ["POISSON", "🐟"], ["ETOILE", "⭐"]] },
    { id: "fruit", name: "Les fruits", words: [["POMME", "🍎"], ["POIRE", "🍐"], ["RAISIN", "🍇"], ["CITRON", "🍋"], ["MELON", "🍈"], ["KIWI", "🥝"], ["BANANE", "🍌"], ["CERISE", "🍒"], ["FRAISE", "🍓"], ["ANANAS", "🍍"]] },
    { id: "food", name: "Miam miam", words: [["GATEAU", "🎂"], ["PIZZA", "🍕"], ["PAIN", "🍞"], ["LAIT", "🥛"], ["OEUF", "🥚"], ["RIZ", "🍚"], ["SOUPE", "🍲"], ["FROMAGE", "🧀"], ["BISCUIT", "🍪"], ["MIEL", "🍯"]] },
    { id: "toys", name: "Les jouets", words: [["BALLON", "⚽"], ["TAMBOUR", "🥁"], ["NOUNOURS", "🧸"], ["ROBOT", "🤖"], ["TRAIN", "🚂"], ["PUZZLE", "🧩"], ["ROLLERS", "🛼"], ["CUBES", "🧱"], ["TOUPIE", "🪀"], ["POUPEE", "🪆"]] },
    { id: "colors", name: "Les couleurs", words: [["ROUGE", "🔴"], ["BLEU", "🔵"], ["VERT", "🟢"], ["JAUNE", "🟡"], ["ROSE", "💗"], ["VIOLET", "🟣"], ["ORANGE", "🟠"], ["MARRON", "🟤"], ["NOIR", "⚫"], ["BLANC", "⚪"]] },
    { id: "bugs", name: "Petites bêtes", words: [["FOURMI", "🐜"], ["ABEILLE", "🐝"], ["CHENILLE", "🐛"], ["ESCARGOT", "🐌"], ["ARAIGNEE", "🕷️"], ["VER", "🪱"], ["MOUCHE", "🪰"], ["GRILLON", "🦗"], ["PAPILLON", "🦋"]] },
    { id: "sky", name: "Dans le ciel", words: [["SOLEIL", "☀️"], ["LUNE", "🌙"], ["ETOILE", "⭐"], ["NUAGE", "☁️"], ["PLUIE", "🌧️"], ["NEIGE", "❄️"], ["VENT", "🌬️"], ["ECLAIR", "⚡"], ["PLANETE", "🪐"], ["ORAGE", "⛈️"]] },
    { id: "go", name: "Ça roule !", words: [["VOITURE", "🚗"], ["BUS", "🚌"], ["VELO", "🚲"], ["TRAIN", "🚆"], ["AVION", "✈️"], ["BATEAU", "⛵"], ["CAMION", "🚚"], ["FUSEE", "🚀"], ["TAXI", "🚕"], ["MOTO", "🏍️"]] },
  ],
  de: [
    { id: "pets", name: "Haustiere", words: [["KATZE", "🐱"], ["HUND", "🐶"], ["FISCH", "🐟"], ["VOGEL", "🐦"], ["HASE", "🐰"], ["MAUS", "🐭"], ["HAMSTER", "🐹"], ["PONY", "🐴"], ["PAPAGEI", "🦜"]] },
    { id: "farm", name: "Auf dem Bauernhof", words: [["KUH", "🐮"], ["TRUTHAHN", "🦃"], ["HUHN", "🐔"], ["SCHAF", "🐑"], ["ZIEGE", "🐐"], ["ENTE", "🦆"], ["PFERD", "🐴"], ["MAIS", "🌽"], ["TRAKTOR", "🚜"], ["HAHN", "🐓"]] },
    { id: "zoo", name: "Im Zoo", words: [["LÖWE", "🦁"], ["TIGER", "🐯"], ["BÄR", "🐻"], ["AFFE", "🐵"], ["ZEBRA", "🦓"], ["PANDA", "🐼"], ["FUCHS", "🦊"], ["WOLF", "🐺"], ["EULE", "🦉"], ["SCHLANGE", "🐍"]] },
    { id: "sea", name: "Im Meer", words: [["WAL", "🐳"], ["KRABBE", "🦀"], ["HAI", "🦈"], ["ROBBE", "🦭"], ["KRAKE", "🐙"], ["MUSCHEL", "🐚"], ["BOOT", "⛵"], ["WELLE", "🌊"], ["DELFIN", "🐬"], ["FISCH", "🐟"]] },
    { id: "fruit", name: "Obst", words: [["APFEL", "🍎"], ["BIRNE", "🍐"], ["TRAUBE", "🍇"], ["ZITRONE", "🍋"], ["MELONE", "🍈"], ["KIWI", "🥝"], ["BANANE", "🍌"], ["KIRSCHE", "🍒"], ["ERDBEERE", "🍓"], ["MANGO", "🥭"]] },
    { id: "food", name: "Lecker", words: [["KUCHEN", "🎂"], ["PIZZA", "🍕"], ["BROT", "🍞"], ["MILCH", "🥛"], ["REIS", "🍚"], ["SUPPE", "🍲"], ["KÄSE", "🧀"], ["KEKS", "🍪"], ["HONIG", "🍯"], ["NUDELN", "🍝"]] },
    { id: "toys", name: "Spielzeug", words: [["BALL", "⚽"], ["DRACHEN", "🪁"], ["TROMMEL", "🥁"], ["TEDDY", "🧸"], ["ROBOTER", "🤖"], ["ZUG", "🚂"], ["PUZZLE", "🧩"], ["WÜRFEL", "🎲"], ["PUPPE", "🪆"], ["KREISEL", "🪀"]] },
    { id: "colors", name: "Farben", words: [["ROT", "🔴"], ["BLAU", "🔵"], ["GRÜN", "🟢"], ["GELB", "🟡"], ["ROSA", "💗"], ["LILA", "🟣"], ["ORANGE", "🟠"], ["BRAUN", "🟤"], ["SCHWARZ", "⚫"], ["WEISS", "⚪"]] },
    { id: "bugs", name: "Krabbeltiere", words: [["AMEISE", "🐜"], ["BIENE", "🐝"], ["RAUPE", "🐛"], ["SCHNECKE", "🐌"], ["SPINNE", "🕷️"], ["WURM", "🪱"], ["FLIEGE", "🪰"], ["GRILLE", "🦗"], ["KÄFER", "🐞"], ["FALTER", "🦋"]] },
    { id: "sky", name: "Am Himmel", words: [["SONNE", "☀️"], ["MOND", "🌙"], ["STERN", "⭐"], ["WOLKE", "☁️"], ["REGEN", "🌧️"], ["SCHNEE", "❄️"], ["WIND", "🌬️"], ["BLITZ", "⚡"], ["PLANET", "🪐"], ["GEWITTER", "⛈️"]] },
    { id: "go", name: "Fahrzeuge", words: [["AUTO", "🚗"], ["BUS", "🚌"], ["FAHRRAD", "🚲"], ["ZUG", "🚆"], ["FLUGZEUG", "✈️"], ["SCHIFF", "🚢"], ["LASTER", "🚚"], ["RAKETE", "🚀"], ["TAXI", "🚕"], ["BOOT", "⛵"]] },
  ],
  it: [
    { id: "pets", name: "Animali domestici", words: [["GATTO", "🐱"], ["CANE", "🐶"], ["PESCE", "🐟"], ["UCCELLO", "🐦"], ["CONIGLIO", "🐰"], ["TOPO", "🐭"], ["TARTARUGA", "🐢"], ["PONY", "🐴"], ["PAPPAGALLO", "🦜"], ["CRICETO", "🐹"]] },
    { id: "farm", name: "In fattoria", words: [["MUCCA", "🐮"], ["TACCHINO", "🦃"], ["GALLINA", "🐔"], ["PECORA", "🐑"], ["CAPRA", "🐐"], ["ANATRA", "🦆"], ["CAVALLO", "🐴"], ["UOVO", "🥚"], ["MAIS", "🌽"], ["TRATTORE", "🚜"]] },
    { id: "zoo", name: "Allo zoo", words: [["LEONE", "🦁"], ["TIGRE", "🐯"], ["ORSO", "🐻"], ["SCIMMIA", "🐵"], ["ZEBRA", "🦓"], ["PANDA", "🐼"], ["VOLPE", "🦊"], ["LUPO", "🐺"], ["GUFO", "🦉"], ["SERPENTE", "🐍"]] },
    { id: "sea", name: "In mare", words: [["BALENA", "🐳"], ["GRANCHIO", "🦀"], ["SQUALO", "🦈"], ["FOCA", "🦭"], ["POLPO", "🐙"], ["CONCHIGLIA", "🐚"], ["BARCA", "⛵"], ["ONDA", "🌊"], ["DELFINO", "🐬"], ["PESCE", "🐟"]] },
    { id: "fruit", name: "Frutta", words: [["MELA", "🍎"], ["PERA", "🍐"], ["UVA", "🍇"], ["LIMONE", "🍋"], ["MELONE", "🍈"], ["KIWI", "🥝"], ["BANANA", "🍌"], ["CILIEGIA", "🍒"], ["PESCA", "🍑"], ["MANGO", "🥭"]] },
    { id: "food", name: "Cibi buoni", words: [["TORTA", "🎂"], ["PIZZA", "🍕"], ["PANE", "🍞"], ["LATTE", "🥛"], ["UOVO", "🥚"], ["RISO", "🍚"], ["ZUPPA", "🍲"], ["FORMAGGIO", "🧀"], ["BISCOTTO", "🍪"], ["MIELE", "🍯"]] },
    { id: "toys", name: "Giocattoli", words: [["PALLA", "⚽"], ["AQUILONE", "🪁"], ["TAMBURO", "🥁"], ["PELUCHE", "🧸"], ["ROBOT", "🤖"], ["TRENO", "🚂"], ["PUZZLE", "🧩"], ["DADO", "🎲"], ["PATTINI", "🛼"], ["MATTONCINI", "🧱"]] },
    { id: "colors", name: "Colori", words: [["ROSSO", "🔴"], ["BLU", "🔵"], ["VERDE", "🟢"], ["GIALLO", "🟡"], ["ROSA", "💗"], ["VIOLA", "🟣"], ["ARANCIONE", "🟠"], ["MARRONE", "🟤"], ["NERO", "⚫"], ["BIANCO", "⚪"]] },
    { id: "bugs", name: "Insetti", words: [["FORMICA", "🐜"], ["APE", "🐝"], ["LUMACA", "🐌"], ["RAGNO", "🕷️"], ["VERME", "🪱"], ["MOSCA", "🪰"], ["GRILLO", "🦗"], ["COCCINELLA", "🐞"], ["ZANZARA", "🦟"]] },
    { id: "sky", name: "Nel cielo", words: [["SOLE", "☀️"], ["LUNA", "🌙"], ["STELLA", "⭐"], ["NUVOLA", "☁️"], ["COMETA", "☄️"], ["NEVE", "❄️"], ["VENTO", "🌬️"], ["ARCOBALENO", "🌈"], ["TEMPESTA", "⛈️"], ["PIANETA", "🪐"]] },
    { id: "go", name: "Cose che vanno", words: [["AUTO", "🚗"], ["BUS", "🚌"], ["BICI", "🚲"], ["TRENO", "🚆"], ["AEREO", "✈️"], ["BARCA", "⛵"], ["CAMION", "🚚"], ["RAZZO", "🚀"], ["TAXI", "🚕"], ["NAVE", "🚢"]] },
  ],
  pl: [
    { id: "pets", name: "Zwierzaki", words: [["KOT", "🐱"], ["PIES", "🐶"], ["RYBKA", "🐟"], ["PTAK", "🐦"], ["KRÓLIK", "🐰"], ["MYSZ", "🐭"], ["ŻÓŁW", "🐢"], ["KUCYK", "🐴"], ["PAPUGA", "🦜"], ["CHOMIK", "🐹"]] },
    { id: "farm", name: "Na wsi", words: [["KROWA", "🐮"], ["INDYK", "🦃"], ["KURA", "🐔"], ["OWCA", "🐑"], ["KOZA", "🐐"], ["KACZKA", "🦆"], ["KOŃ", "🐴"], ["JAJKO", "🥚"], ["KUKURYDZA", "🌽"], ["TRAKTOR", "🚜"]] },
    { id: "zoo", name: "W zoo", words: [["LEW", "🦁"], ["TYGRYS", "🐯"], ["MIŚ", "🐻"], ["MAŁPA", "🐵"], ["ZEBRA", "🦓"], ["PANDA", "🐼"], ["LIS", "🦊"], ["WILK", "🐺"], ["SOWA", "🦉"], ["WĄŻ", "🐍"]] },
    { id: "sea", name: "W morzu", words: [["WIELORYB", "🐳"], ["KRAB", "🦀"], ["REKIN", "🦈"], ["FOKA", "🦭"], ["OŚMIORNICA", "🐙"], ["MUSZLA", "🐚"], ["ŁÓDKA", "⛵"], ["FALA", "🌊"], ["DELFIN", "🐬"], ["RYBA", "🐟"]] },
    { id: "fruit", name: "Owoce", words: [["JABŁKO", "🍎"], ["GRUSZKA", "🍐"], ["WINOGRONO", "🍇"], ["CYTRYNA", "🍋"], ["MELON", "🍈"], ["KIWI", "🥝"], ["BANAN", "🍌"], ["WIŚNIA", "🍒"], ["BRZOSKWINIA", "🍑"], ["MANGO", "🥭"]] },
    { id: "food", name: "Pyszne jedzenie", words: [["TORT", "🎂"], ["PIZZA", "🍕"], ["CHLEB", "🍞"], ["MLEKO", "🥛"], ["JAJKO", "🥚"], ["RYŻ", "🍚"], ["ZUPA", "🍲"], ["SER", "🧀"], ["CIASTKO", "🍪"], ["MIÓD", "🍯"]] },
    { id: "toys", name: "Zabawki", words: [["PIŁKA", "⚽"], ["LATAWIEC", "🪁"], ["BĘBEN", "🥁"], ["MIŚ", "🧸"], ["ROBOT", "🤖"], ["POCIĄG", "🚂"], ["PUZZLE", "🧩"], ["KOSTKA", "🎲"], ["ROLKI", "🛼"], ["KLOCKI", "🧱"]] },
    { id: "colors", name: "Kolory", words: [["CZERWIEŃ", "🔴"], ["BŁĘKIT", "🔵"], ["ZIELEŃ", "🟢"], ["ŻÓŁĆ", "🟡"], ["RÓŻ", "💗"], ["FIOLET", "🟣"], ["POMARAŃCZ", "🟠"], ["BRĄZ", "🟤"], ["CZERŃ", "⚫"], ["BIEL", "⚪"]] },
    { id: "bugs", name: "Owady", words: [["MRÓWKA", "🐜"], ["PSZCZOŁA", "🐝"], ["ŚLIMAK", "🐌"], ["PAJĄK", "🕷️"], ["ROBAK", "🪱"], ["MUCHA", "🪰"], ["ŚWIERSZCZ", "🦗"], ["BIEDRONKA", "🐞"], ["KOMAR", "🦟"]] },
    { id: "sky", name: "Na niebie", words: [["SŁOŃCE", "☀️"], ["KSIĘŻYC", "🌙"], ["GWIAZDA", "⭐"], ["CHMURA", "☁️"], ["KOMETA", "☄️"], ["ŚNIEG", "❄️"], ["WIATR", "🌬️"], ["TĘCZA", "🌈"], ["BURZA", "⛈️"], ["PLANETA", "🪐"]] },
    { id: "go", name: "Pojazdy", words: [["AUTO", "🚗"], ["AUTOBUS", "🚌"], ["ROWER", "🚲"], ["POCIĄG", "🚆"], ["SAMOLOT", "✈️"], ["ŁÓDKA", "⛵"], ["CIĘŻARÓWKA", "🚚"], ["RAKIETA", "🚀"], ["TAKSÓWKA", "🚕"], ["STATEK", "🚢"]] },
  ],
  nl: [
    { id: "pets", name: "Huisdieren", words: [["KAT", "🐱"], ["HOND", "🐶"], ["VIS", "🐟"], ["VOGEL", "🐦"], ["KONIJN", "🐰"], ["MUIS", "🐭"], ["SCHILDPAD", "🐢"], ["PONY", "🐴"], ["PAPEGAAI", "🦜"], ["HAMSTER", "🐹"]] },
    { id: "farm", name: "Op de boerderij", words: [["KOE", "🐮"], ["KALKOEN", "🦃"], ["KIP", "🐔"], ["SCHAAP", "🐑"], ["GEIT", "🐐"], ["EEND", "🦆"], ["PAARD", "🐴"], ["KUIKEN", "🐥"], ["MAIS", "🌽"], ["TRACTOR", "🚜"]] },
    { id: "zoo", name: "In de dierentuin", words: [["LEEUW", "🦁"], ["TIJGER", "🐯"], ["BEER", "🐻"], ["AAP", "🐵"], ["ZEBRA", "🦓"], ["PANDA", "🐼"], ["VOS", "🦊"], ["WOLF", "🐺"], ["UIL", "🦉"], ["SLANG", "🐍"]] },
    { id: "sea", name: "In de zee", words: [["WALVIS", "🐳"], ["KRAB", "🦀"], ["HAAI", "🦈"], ["ZEEHOND", "🦭"], ["OCTOPUS", "🐙"], ["SCHELP", "🐚"], ["BOOT", "⛵"], ["GOLF", "🌊"], ["DOLFIJN", "🐬"], ["VIS", "🐟"]] },
    { id: "fruit", name: "Fruit", words: [["APPEL", "🍎"], ["PEER", "🍐"], ["DRUIF", "🍇"], ["CITROEN", "🍋"], ["MELOEN", "🍈"], ["KIWI", "🥝"], ["BANAAN", "🍌"], ["KERS", "🍒"], ["PERZIK", "🍑"], ["MANGO", "🥭"]] },
    { id: "food", name: "Lekker eten", words: [["TAART", "🎂"], ["PIZZA", "🍕"], ["BROOD", "🍞"], ["MELK", "🥛"], ["PASTA", "🍝"], ["RIJST", "🍚"], ["SOEP", "🍲"], ["KAAS", "🧀"], ["KOEKJE", "🍪"], ["HONING", "🍯"]] },
    { id: "toys", name: "Speelgoed", words: [["BAL", "⚽"], ["VLIEGER", "🪁"], ["TROMMEL", "🥁"], ["KNUFFEL", "🧸"], ["ROBOT", "🤖"], ["TREIN", "🚂"], ["PUZZEL", "🧩"], ["DOBBELSTEEN", "🎲"], ["SKATES", "🛼"], ["BLOKKEN", "🧱"]] },
    { id: "colors", name: "Kleuren", words: [["ROOD", "🔴"], ["BLAUW", "🔵"], ["GROEN", "🟢"], ["GEEL", "🟡"], ["ROZE", "💗"], ["PAARS", "🟣"], ["ORANJE", "🟠"], ["BRUIN", "🟤"], ["ZWART", "⚫"], ["WIT", "⚪"]] },
    { id: "bugs", name: "Beestjes", words: [["MIER", "🐜"], ["BIJ", "🐝"], ["SLAK", "🐌"], ["SPIN", "🕷️"], ["WORM", "🪱"], ["VLIEG", "🪰"], ["KRIEKJE", "🦗"], ["KEVER", "🐞"], ["MUG", "🦟"]] },
    { id: "sky", name: "In de lucht", words: [["ZON", "☀️"], ["MAAN", "🌙"], ["STER", "⭐"], ["WOLK", "☁️"], ["KOMEET", "☄️"], ["SNEEUW", "❄️"], ["WIND", "🌬️"], ["REGENBOOG", "🌈"], ["ONWEER", "⛈️"], ["PLANEET", "🪐"]] },
    { id: "go", name: "Op weg", words: [["AUTO", "🚗"], ["BUS", "🚌"], ["FIETS", "🚲"], ["TREIN", "🚆"], ["VLIEGTUIG", "✈️"], ["BOOT", "⛵"], ["TRUCK", "🚚"], ["RAKET", "🚀"], ["TAXI", "🚕"], ["SCHIP", "🚢"]] },
  ],
  sv: [
    { id: "pets", name: "Husdjur", words: [["KATT", "🐱"], ["HUND", "🐶"], ["FISK", "🐟"], ["FÅGEL", "🐦"], ["KANIN", "🐰"], ["MUS", "🐭"], ["SKÖLDPADDA", "🐢"], ["PONNY", "🐴"], ["PAPEGOJA", "🦜"], ["HAMSTER", "🐹"]] },
    { id: "farm", name: "På gården", words: [["KO", "🐮"], ["KALKON", "🦃"], ["HÖNA", "🐔"], ["FÅR", "🐑"], ["GET", "🐐"], ["ANDA", "🦆"], ["HÄST", "🐴"], ["ÄGG", "🥚"], ["MAJS", "🌽"], ["TRAKTOR", "🚜"]] },
    { id: "zoo", name: "På zoo", words: [["LEJON", "🦁"], ["TIGER", "🐯"], ["BJÖRN", "🐻"], ["APA", "🐵"], ["ZEBRA", "🦓"], ["PANDA", "🐼"], ["RÄV", "🦊"], ["VARG", "🐺"], ["UGGLA", "🦉"], ["ORM", "🐍"]] },
    { id: "sea", name: "I havet", words: [["VAL", "🐳"], ["KRABBA", "🦀"], ["HAJ", "🦈"], ["SÄL", "🦭"], ["BLÄCKFISK", "🐙"], ["MUSSLA", "🐚"], ["BÅT", "⛵"], ["VÅG", "🌊"], ["DELFIN", "🐬"], ["FISK", "🐟"]] },
    { id: "fruit", name: "Frukt", words: [["ÄPPLE", "🍎"], ["PÄRON", "🍐"], ["DRUVA", "🍇"], ["CITRON", "🍋"], ["MELON", "🍈"], ["KIWI", "🥝"], ["BANAN", "🍌"], ["KÖRSBÄR", "🍒"], ["PERSIKA", "🍑"], ["MANGO", "🥭"]] },
    { id: "food", name: "Mumsig mat", words: [["TÅRTA", "🎂"], ["PIZZA", "🍕"], ["BRÖD", "🍞"], ["MJÖLK", "🥛"], ["ÄGG", "🥚"], ["RIS", "🍚"], ["SOPPA", "🍲"], ["OST", "🧀"], ["KEX", "🍪"], ["HONUNG", "🍯"]] },
    { id: "toys", name: "Leksaker", words: [["BOLL", "⚽"], ["DRAKE", "🪁"], ["TRUMMA", "🥁"], ["NALLE", "🧸"], ["ROBOT", "🤖"], ["TÅG", "🚂"], ["PUSSEL", "🧩"], ["TÄRNING", "🎲"], ["SKRIDSKOR", "🛼"], ["KLOSSAR", "🧱"]] },
    { id: "colors", name: "Färger", words: [["RÖD", "🔴"], ["BLÅ", "🔵"], ["GRÖN", "🟢"], ["GUL", "🟡"], ["ROSA", "💗"], ["LILA", "🟣"], ["ORANGE", "🟠"], ["BRUN", "🟤"], ["SVART", "⚫"], ["VIT", "⚪"]] },
    { id: "bugs", name: "Småkryp", words: [["MYRA", "🐜"], ["BI", "🐝"], ["SNÄCKA", "🐌"], ["SPINDEL", "🕷️"], ["MASK", "🪱"], ["FLUGA", "🪰"], ["SYRSA", "🦗"], ["FJÄRIL", "🦋"], ["MYGGA", "🦟"]] },
    { id: "sky", name: "På himlen", words: [["SOL", "☀️"], ["MÅNE", "🌙"], ["STJÄRNA", "⭐"], ["MOLN", "☁️"], ["KOMET", "☄️"], ["SNÖ", "❄️"], ["VIND", "🌬️"], ["REGNBÅGE", "🌈"], ["STORM", "⛈️"], ["PLANET", "🪐"]] },
    { id: "go", name: "Fordon", words: [["BIL", "🚗"], ["BUSS", "🚌"], ["CYKEL", "🚲"], ["TÅG", "🚆"], ["FLYGPLAN", "✈️"], ["BÅT", "⛵"], ["LASTBIL", "🚚"], ["RAKET", "🚀"], ["TAXI", "🚕"], ["SKEPP", "🚢"]] },
  ],
  ja: [
    { id: "pets", name: "ペット", words: [["コネコ", "🐱"], ["コイヌ", "🐶"], ["キンギョ", "🐟"], ["コトリ", "🐦"], ["ウサギ", "🐰"], ["ネズミ", "🐭"], ["ミドリガメ", "🐢"], ["ポニー", "🐴"], ["インコ", "🦜"], ["ハムスター", "🐹"]] },
    { id: "farm", name: "牧場", words: [["ホルスタイン", "🐮"], ["シチメンチョウ", "🦃"], ["ニワトリ", "🐔"], ["ヒツジ", "🐑"], ["コヤギ", "🐐"], ["アヒル", "🦆"], ["コウマ", "🐴"], ["タマゴ", "🥚"], ["トウモロコシ", "🌽"], ["トラクター", "🚜"]] },
    { id: "zoo", name: "動物園", words: [["ライオン", "🦁"], ["タイガー", "🐯"], ["ヒグマ", "🐻"], ["テナガザル", "🐵"], ["シマウマ", "🦓"], ["パンダ", "🐼"], ["キツネ", "🦊"], ["オオカミ", "🐺"], ["フクロウ", "🦉"], ["コブラ", "🐍"]] },
    { id: "sea", name: "海のなか", words: [["クジラ", "🐳"], ["ズワイガニ", "🦀"], ["ジンベエザメ", "🦈"], ["アザラシ", "🦭"], ["ミズダコ", "🐙"], ["カイガラ", "🐚"], ["ヨット", "⛵"], ["サザナミ", "🌊"], ["イルカ", "🐬"], ["サカナ", "🐟"]] },
    { id: "fruit", name: "くだもの", words: [["リンゴ", "🍎"], ["ヨウナシ", "🍐"], ["ブドウ", "🍇"], ["レモン", "🍋"], ["メロン", "🍈"], ["キウイ", "🥝"], ["バナナ", "🍌"], ["サクランボ", "🍒"], ["ピーチ", "🍑"], ["マンゴー", "🥭"]] },
    { id: "food", name: "おいしいもの", words: [["ケーキ", "🎂"], ["ラーメン", "🍜"], ["トースト", "🍞"], ["ミルク", "🥛"], ["オムレツ", "🍳"], ["オニギリ", "🍙"], ["スープ", "🍲"], ["チーズ", "🧀"], ["クッキー", "🍪"], ["ハチミツ", "🍯"]] },
    { id: "toys", name: "おもちゃ", words: [["ボール", "⚽"], ["カイト", "🪁"], ["ドラム", "🥁"], ["ヌイグルミ", "🧸"], ["ロボット", "🤖"], ["キカンシャ", "🚂"], ["パズル", "🧩"], ["サイコロ", "🎲"], ["スケート", "🛼"], ["ブロック", "🧱"]] },
    { id: "colors", name: "いろ", words: [["レッド", "🔴"], ["ブルー", "🔵"], ["グリーン", "🟢"], ["イエロー", "🟡"], ["ピンク", "💗"], ["パープル", "🟣"], ["オレンジ", "🟠"], ["ブラウン", "🟤"], ["ブラック", "⚫"], ["ホワイト", "⚪"]] },
    { id: "bugs", name: "むし", words: [["クロアリ", "🐜"], ["ミツバチ", "🐝"], ["カタツムリ", "🐌"], ["ジョロウグモ", "🕷️"], ["ミミズ", "🪱"], ["イエバエ", "🪰"], ["コオロギ", "🦗"], ["テントウムシ", "🐞"], ["ヤブカ", "🦟"]] },
    { id: "sky", name: "空", words: [["タイヨウ", "☀️"], ["ミカヅキ", "🌙"], ["ホシゾラ", "⭐"], ["ニュウドウグモ", "☁️"], ["ホウキボシ", "☄️"], ["ボタンユキ", "❄️"], ["タイフウ", "🌬️"], ["レインボー", "🌈"], ["カミナリ", "⛈️"], ["ワクセイ", "🪐"]] },
    { id: "go", name: "のりもの", words: [["クルマ", "🚗"], ["ミニバス", "🚌"], ["ジテンシャ", "🚲"], ["デンシャ", "🚆"], ["ヒコウキ", "✈️"], ["ボート", "⛵"], ["トラック", "🚚"], ["ロケット", "🚀"], ["タクシー", "🚕"], ["フェリー", "🚢"]] },
  ],
  ko: [
    { id: "pets", name: "반려동물", words: [["고양이", "🐱"], ["강아지", "🐶"], ["금붕어", "🐟"], ["참새", "🐦"], ["토끼", "🐰"], ["생쥐", "🐭"], ["거북이", "🐢"], ["조랑말", "🐴"], ["앵무새", "🦜"], ["햄스터", "🐹"]] },
    { id: "farm", name: "농장에서", words: [["젖소", "🐮"], ["칠면조", "🦃"], ["암탉", "🐔"], ["아기양", "🐑"], ["염소", "🐐"], ["오리", "🦆"], ["망아지", "🐴"], ["달걀", "🥚"], ["옥수수", "🌽"], ["트랙터", "🚜"]] },
    { id: "zoo", name: "동물원에서", words: [["사자", "🦁"], ["호랑이", "🐯"], ["불곰", "🐻"], ["원숭이", "🐵"], ["얼룩말", "🦓"], ["판다", "🐼"], ["여우", "🦊"], ["늑대", "🐺"], ["부엉이", "🦉"], ["코브라", "🐍"]] },
    { id: "sea", name: "바다에서", words: [["고래", "🐳"], ["꽃게", "🦀"], ["상어", "🦈"], ["물개", "🦭"], ["문어", "🐙"], ["조개", "🐚"], ["돛단배", "⛵"], ["파도", "🌊"], ["돌고래", "🐬"], ["물고기", "🐟"]] },
    { id: "fruit", name: "과일", words: [["사과", "🍎"], ["서양배", "🍐"], ["포도", "🍇"], ["레몬", "🍋"], ["멜론", "🍈"], ["키위", "🥝"], ["바나나", "🍌"], ["체리", "🍒"], ["복숭아", "🍑"], ["망고", "🥭"]] },
    { id: "food", name: "맛있는 음식", words: [["케이크", "🎂"], ["피자", "🍕"], ["식빵", "🍞"], ["우유", "🥛"], ["달걀", "🥚"], ["쌀밥", "🍚"], ["된장국", "🍲"], ["치즈", "🧀"], ["쿠키", "🍪"], ["벌꿀", "🍯"]] },
    { id: "toys", name: "장난감", words: [["축구공", "⚽"], ["방패연", "🪁"], ["드럼", "🥁"], ["곰인형", "🧸"], ["로봇", "🤖"], ["기차", "🚂"], ["퍼즐", "🧩"], ["주사위", "🎲"], ["롤러스케이트", "🛼"], ["블록", "🧱"]] },
    { id: "colors", name: "색깔", words: [["빨강", "🔴"], ["파랑", "🔵"], ["초록", "🟢"], ["노랑", "🟡"], ["분홍", "💗"], ["보라", "🟣"], ["주황", "🟠"], ["갈색", "🟤"], ["검정", "⚫"], ["하양", "⚪"]] },
    { id: "bugs", name: "곤충", words: [["개미", "🐜"], ["꿀벌", "🐝"], ["달팽이", "🐌"], ["거미", "🕷️"], ["지렁이", "🪱"], ["파리", "🪰"], ["귀뚜라미", "🦗"], ["무당벌레", "🐞"], ["모기", "🦟"]] },
    { id: "sky", name: "하늘에서", words: [["태양", "☀️"], ["초승달", "🌙"], ["샛별", "⭐"], ["구름", "☁️"], ["혜성", "☄️"], ["눈송이", "❄️"], ["바람", "🌬️"], ["무지개", "🌈"], ["폭풍", "⛈️"], ["행성", "🪐"]] },
    { id: "go", name: "탈것", words: [["자동차", "🚗"], ["버스", "🚌"], ["자전거", "🚲"], ["기차", "🚆"], ["비행기", "✈️"], ["돛단배", "⛵"], ["트럭", "🚚"], ["로켓", "🚀"], ["택시", "🚕"], ["여객선", "🚢"]] },
  ],
};

/** The kids' themes in the shape the generator takes. */
export const kidsThemes: Record<Locale, Theme[]> = Object.fromEntries(
  (Object.keys(raw) as Locale[]).map((l) => [l, raw[l].map((t) => ({ id: t.id, name: t.name, words: t.words.map(([w]) => w) }))]),
) as Record<Locale, Theme[]>;

/** The picture for a word of a kids' theme, if it has one. */
export function kidsPic(locale: Locale, themeId: string, word: string): string | undefined {
  return raw[locale].find((t) => t.id === themeId)?.words.find(([w]) => w === word)?.[1];
}

/** Themes with enough short words (6 letters or fewer) to vary the 6 × 6 grid. */
export function smallGridThemes(locale: Locale): Theme[] {
  return kidsThemes[locale].filter((t) => t.words.filter((w) => Array.from(w).length <= 6).length >= 5);
}
