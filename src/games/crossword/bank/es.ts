/** Banco de crucigramas en español: "PALABRA|pista" por línea (sin tildes; se conserva la Ñ). */
const bank = `
ABEJA|Hace la miel
ABRIGO|Prenda para el frío
AGUILA|Gran ave rapaz
AGUJA|Sirve para coser
AJO|Diente de olor fuerte
ALAS|Las usan los pájaros para volar
ALFOMBRA|Cubre el suelo del salón
ANCLA|Sujeta el barco al fondo
ANILLO|Joya para el dedo
ARAÑA|Teje su tela con ocho patas
ARBOL|Tiene tronco, ramas y hojas
ARCO|Lanza flechas
ARENA|Cubre la playa
ARROZ|Base de la paella
AVION|Vuela por el cielo con pasajeros
AZUCAR|Endulza el café
BALLENA|El mamífero más grande del mar
BANCO|Asiento largo del parque
BARCO|Navega por el mar
BICICLETA|Dos ruedas y pedales
BIGOTE|Pelo sobre el labio
BOLSO|Lo lleva una persona colgado del hombro
BOSQUE|Muchos árboles juntos
BOTELLA|Envase de vidrio para bebidas
BOTON|Abrocha la camisa
BRUJA|Vuela en escoba
BUFANDA|Abriga el cuello
BURRO|Animal que rebuzna
CABALLO|Galopa con jinete
CACTUS|Planta del desierto con espinas
CAFE|Bebida negra de la mañana
CAJA|Recipiente de cartón
CALCETIN|Va dentro del zapato
CAMA|Mueble para dormir
CAMINO|Senda para andar
CAMPANA|Suena en lo alto de la iglesia
CANGURO|Salta y tiene bolsa
CARACOL|Lleva su casa a cuestas
CARTA|Se envía en un sobre
CASTILLO|Hogar de un rey
CEBOLLA|Te hace llorar al cortarla
CEREZA|Fruta roja y pequeña con hueso
CIELO|Es azul en un día despejado
CIRCO|Espectáculo con payasos
COCINA|Donde se preparan las comidas
COHETE|Viaja al espacio
COLLAR|Joya para el cuello
COMETA|Vuela atada a un hilo
CORONA|La lleva la reina
CUCHARA|Para comer sopa
CUERDA|Sirve para atar
CUEVA|Hueco en la montaña
DADO|Cubo con puntos para jugar
DEDO|Hay cinco en cada mano
DESIERTO|Lugar seco y con arena
DIAMANTE|La piedra más dura
DIENTE|Se cepilla cada día
DRAGON|Monstruo que echa fuego
DUCHA|Para lavarse de pie
ESCALERA|Sirve para subir
ESCOBA|Barre el suelo
ESPADA|Arma del caballero
ESTRELLA|Brilla de noche
FARO|Torre que guía a los barcos
FLAUTA|Instrumento de viento
FLOR|La rosa es una
FOCA|Animal marino que aplaude
FRESA|Fruta roja de primavera
FUEGO|Quema y da calor
GAFAS|Ayudan a ver mejor
GALLETA|Dulce horneado y crujiente
GALLINA|Pone huevos
GATO|Maúlla
GIGANTE|Persona enorme de los cuentos
GLOBO|Se infla con aire
GUANTE|Abriga la mano
GUITARRA|Instrumento de seis cuerdas
GUSANO|Vive en la manzana
HADA|Ser mágico con alas
HELADO|Postre frío de verano
HIELO|Agua congelada
HIERBA|Cubre el prado
HOJA|Cae del árbol en otoño
HORMIGA|Insecto trabajador
HUEVO|Lo pone la gallina
HUMO|Sale de la chimenea
IGLU|Casa de hielo
INSECTO|Tiene seis patas
INVIERNO|Estación más fría
ISLA|Tierra rodeada de agua
JABON|Hace espuma al lavarse
JARDIN|Lugar con flores
JIRAFA|Animal de cuello largo
JUGUETE|Objeto para jugar
LAGO|Agua rodeada de tierra
LANA|La dan las ovejas
LAPIZ|Sirve para escribir y borrar
LECHE|Bebida blanca de la vaca
LECHUZA|Ave nocturna
LIBRO|Tiene páginas para leer
LLAVE|Abre la puerta
LLUVIA|Agua que cae de las nubes
LOBO|Aúlla a la luna
LUNA|Brilla de noche en el cielo
MAPA|Dibujo de un territorio
MAR|Gran masa de agua salada
MARIPOSA|Insecto de alas de colores
MEDUSA|Animal marino transparente
MIEL|La hacen las abejas
MOCHILA|Bolsa para la espalda
MOLINO|Muele el trigo con el viento
MONEDA|Dinero de metal
MONTAÑA|Elevación muy alta
MURCIELAGO|Vuela de noche y cuelga cabeza abajo
MUSEO|Edificio con obras de arte
NARANJA|Fruta y color
NARIZ|Sirve para oler
NAVIDAD|Fiesta del 25 de diciembre
NIDO|Casa del pájaro
NIEVE|Copos blancos del invierno
NUBE|Algodón blanco del cielo
NUEZ|Fruto seco arrugado
OCEANO|Mar enorme
OJO|Sirve para ver
OLA|Movimiento del mar
OLIVO|Árbol de las aceitunas
OREJA|Sirve para oír
OSO|Animal grande que hiberna
OTOÑO|Estación en que caen las hojas
OVEJA|Da lana
PALACIO|Casa de los reyes
PALOMA|Ave de la paz
PAN|Se hace con harina en el horno
PANTALON|Prenda para las piernas
PARAGUAS|Te protege de la lluvia
PATATA|Tubérculo para freír
PAYASO|Hace reír en el circo
PEINE|Sirve para el pelo
PELOTA|Se patea en el fútbol
PERA|Fruta con forma de campana
PERRO|Ladra
PEZ|Nada con aletas
PIANO|Tiene teclas blancas y negras
PIEDRA|Trozo de roca
PINGUINO|Ave que no vuela y nada
PIÑA|Fruta tropical con corona
PIRATA|Ladrón del mar
PISCINA|Para nadar en verano
PLANETA|La Tierra es uno
PLATANO|Fruta amarilla y alargada
PLAYA|Arena junto al mar
PLUMA|Cubre a las aves
PUENTE|Cruza el río
PUERTA|Se abre para entrar
PULPO|Tiene ocho brazos
QUESO|Le gusta al ratón
RANA|Croa en la charca
RATON|Pequeño roedor
RAYO|Luz de la tormenta
REGALO|Se da en los cumpleaños
REINA|Esposa del rey
RELOJ|Marca la hora
RIO|Corre hacia el mar
ROBOT|Máquina que imita a una persona
ROSA|Flor con espinas
RUEDA|Gira en el coche
SAL|Condimento blanco
SANDIA|Fruta verde por fuera y roja por dentro
SARTEN|Para freír huevos
SEMILLA|De ella nace la planta
SERPIENTE|Reptil sin patas
SILLA|Asiento con respaldo
SOL|Estrella que nos da luz
SOMBRA|Silueta oscura
SOMBRERO|Se pone en la cabeza
SOPA|Plato caliente con cuchara
TAMBOR|Se toca con palillos
TAZA|Para el café
TECHO|Parte de arriba de la casa
TELEFONO|Sirve para llamar
TENEDOR|Cubierto con dientes
TIBURON|Pez de dientes afilados
TIENDA|Lugar para comprar
TIERRA|Nuestro planeta
TIJERAS|Cortan papel
TOMATE|Rojo y en la ensalada
TORMENTA|Truenos y relámpagos
TORRE|Construcción alta
TREN|Va por las vías
TRIGO|Cereal del pan
TROMPETA|Instrumento de metal
TULIPAN|Flor de Holanda
TUNEL|Pasa bajo la montaña
UVA|Crece en racimos
VACA|Da leche
VALLE|Tierra entre montañas
VASO|Recipiente para beber
VELA|Da luz con mecha
VENTANA|Hueco con cristal
VERANO|Estación más calurosa
VIOLIN|Instrumento con arco
VOLCAN|Montaña que echa lava
ZANAHORIA|Le encanta al conejo
ZAPATO|Calzado
ZORRO|Animal astuto de cola roja
ZUMO|Bebida de fruta exprimida
`;

export default bank;
