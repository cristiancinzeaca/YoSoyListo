// Páginas públicas para Google: preguntas con respuestas por categoría (/preguntas y /preguntas/:cat).
// Se generan en el servidor a partir de db/questions/*.json, sin JavaScript (las respuestas van en <details>).
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', '..', 'db', 'questions');

const CATS = {
  general: {
    name: 'Cultura general',
    title: 'Preguntas y respuestas de cultura general, con opciones',
    desc: 'Preguntas y respuestas de cultura general con cuatro opciones para un trivial: fáciles, medias y difíciles, con la solución de cada una.',
    intro:
      'Preguntas de cultura general con cuatro opciones y su respuesta, listas para jugar al trivial en casa, en clase o con amigos: costumbres, animales, idiomas, marcas, fiestas, números y curiosidades del día a día. Empiezan por las preguntas fáciles y terminan con las difíciles, así que sirven para cualquier edad. Toca «Ver respuesta» para comprobar si has acertado.',
  },
  historia: {
    name: 'Historia',
    title: 'Preguntas de historia con respuestas',
    desc: 'Preguntas de historia de España y del mundo con respuestas: de la Antigüedad a nuestros días. Juega gratis y demuestra cuánto sabes.',
    intro:
      'Preguntas de historia con respuestas, de la Antigüedad a nuestros días: Roma y Grecia, la Edad Media, la historia de España, las guerras mundiales y los grandes personajes. Son perfectas para repasar antes de un examen o para retar a tu familia. Toca «Ver respuesta» para comprobar si has acertado.',
  },
  geografia: {
    name: 'Geografía',
    title: 'Preguntas de geografía con respuestas',
    desc: 'Preguntas de geografía con respuestas: capitales, ríos, montañas, países y comunidades de España. Juega gratis a conquistar el mapa.',
    intro:
      'Preguntas de geografía con respuestas: capitales del mundo, ríos, montañas, monumentos famosos y las comunidades y provincias de España. Empiezan por las más fáciles y terminan con algunas que solo aciertan los más viajeros. Toca «Ver respuesta» para comprobar si has acertado.',
  },
  ciencia: {
    name: 'Ciencia',
    title: 'Preguntas de ciencia con respuestas',
    desc: 'Preguntas de ciencia con respuestas: cuerpo humano, química, física, astronomía, animales y matemáticas. Juega gratis y aprende jugando.',
    intro:
      'Preguntas de ciencia con respuestas sobre el cuerpo humano, la química, la física, el espacio, los animales y las matemáticas. Muchas incluyen una breve explicación para que aprendas algo nuevo aunque falles. Toca «Ver respuesta» para comprobar si has acertado.',
  },
  arte: {
    name: 'Arte y literatura',
    title: 'Preguntas de arte, literatura, cine y música con respuestas',
    desc: 'Preguntas de arte, literatura, cine y música con respuestas: pintores, escritores, películas, series y canciones. Juega gratis.',
    intro:
      'Preguntas de arte, literatura, cine y música con respuestas: pintores y museos, escritores y novelas, películas, series, dibujos animados y grupos míticos. Hay desde preguntas que sabe cualquiera hasta otras para auténticos expertos. Toca «Ver respuesta» para comprobar si has acertado.',
  },
  deportes: {
    name: 'Deportes',
    title: 'Preguntas de deportes con respuestas',
    desc: 'Preguntas de deportes con respuestas: fútbol, baloncesto, tenis, Fórmula 1, Juegos Olímpicos y más. Juega gratis contra otros jugadores.',
    intro:
      'Preguntas de deportes con respuestas: fútbol, baloncesto, tenis, ciclismo, Fórmula 1, motociclismo y Juegos Olímpicos, con especial atención a los deportistas españoles. Toca «Ver respuesta» para comprobar si has acertado.',
  },
};
const ORDER = ['general', 'historia', 'geografia', 'ciencia', 'arte', 'deportes'];

// Páginas por tema (búsquedas concretas). Cada una filtra las preguntas existentes.
const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const has = (re) => (q) => re.test(norm(`${q.text} ${q.correct}`));
// Palabras al principio de palabra (admite plurales); `not` descarta falsos positivos.
const words = (list, not) => {
  const re = new RegExp(`\\b(${list.join('|')})`);
  const no = not ? new RegExp(`\\b(${not.join('|')})`) : null;
  return (q) => {
    const t = norm(`${q.text} ${q.correct}`);
    return re.test(t) && !(no && no.test(t));
  };
};
const inCats = (cats, f = () => true) => (q, cat) => cats.includes(cat) && f(q);
const ESP = /espan|madrid|barcelona|sevilla|valencia|andaluc|castilla|cataluna|galicia|asturias|canarias|baleares|toledo|granada|cordoba|bilbao|zaragoza|pamplona|franco|reyes catolicos|felipe ii|carlos i\b|alfonso|borbon|constitucion de 1978|transicion|laliga|liga espanola|cervantes|velazquez|goya|picasso|dali|lorca|almodovar|paella|tortilla|sanfermin|fallas|teide|ebro|tajo|duero|guadalquivir|pirineos/;
const THEMES = {
  'para-ninos': {
    name: 'Para niños',
    title: 'Preguntas para niños con respuestas',
    desc: 'Preguntas fáciles para niños con respuestas: animales, colores, cuerpo humano, planetas y curiosidades. Ideales para clase o para jugar en familia.',
    intro:
      'Preguntas sencillas para niños y niñas con sus respuestas: animales, colores, números, el cuerpo humano, los planetas y curiosidades del día a día. Son perfectas para jugar en familia, en un cumpleaños o en clase. Lee la pregunta en voz alta, deja que piensen y luego toca «Ver respuesta».',
    filter: inCats(['general', 'ciencia'], (q) => q.difficulty === 1),
  },
  faciles: {
    name: 'Fáciles',
    title: 'Preguntas fáciles de cultura general con respuestas',
    desc: 'Preguntas fáciles de cultura general con respuestas: historia, geografía, arte y deportes para calentar motores. Juega gratis online.',
    intro:
      'Preguntas fáciles de cultura general con respuestas, para empezar un trivial sin que nadie se quede atrás: historia, geografía, arte, cine y deportes. Si las aciertas casi todas, prueba con las difíciles. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['historia', 'geografia', 'arte', 'deportes'], (q) => q.difficulty === 1),
  },
  dificiles: {
    name: 'Difíciles',
    title: 'Preguntas difíciles de cultura general con respuestas',
    desc: 'Preguntas difíciles de cultura general con respuestas para expertos: historia, ciencia, geografía, arte y deportes. ¿Cuántas aciertas?',
    intro:
      'Preguntas difíciles de cultura general con respuestas, solo para los más listos: datos de historia, ciencia, geografía, arte y deportes que no sabe casi nadie. Si aciertas más de la mitad, tienes un nivel muy alto. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: (q) => q.difficulty === 3,
  },
  espana: {
    name: 'Sobre España',
    title: 'Preguntas sobre España con respuestas',
    desc: 'Preguntas sobre España con respuestas: historia, geografía, comunidades, costumbres, arte y deportistas españoles. ¿Cuánto sabes de España?',
    intro:
      'Preguntas sobre España con respuestas: su historia, sus comunidades y provincias, ríos y montañas, fiestas y costumbres, pintores y escritores, y sus grandes deportistas. Un repaso perfecto para españoles y para quien quiera conocer mejor el país. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: (q) => ESP.test(norm(`${q.text} ${q.correct}`)),
  },
  'historia-de-espana': {
    name: 'Historia de España',
    title: 'Preguntas de historia de España con respuestas',
    desc: 'Preguntas de historia de España con respuestas: Hispania romana, al-Ándalus, Reyes Católicos, el Imperio, la Guerra Civil y la Transición.',
    intro:
      'Preguntas de historia de España con respuestas: de la Hispania romana y al-Ándalus a los Reyes Católicos, el Imperio, la Guerra de la Independencia, la Guerra Civil y la Transición. Muy útiles para repasar la asignatura. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['historia'], (q) => ESP.test(norm(`${q.text} ${q.correct}`)) || /hispania|al-andalus|numancia|covadonga|cid\b|lepanto|trafalgar|pepa|isabel ii|fernando vii|1808|1936|1975|1978|23-f|23 de febrero/.test(norm(`${q.text} ${q.correct}`))),
  },
  capitales: {
    name: 'Capitales',
    title: 'Preguntas de capitales del mundo con respuestas',
    desc: 'Preguntas de capitales del mundo con respuestas: Europa, América, Asia y África. Repasa las capitales jugando.',
    intro:
      'Preguntas sobre capitales del mundo con respuestas: de Europa, América, Asia, África y Oceanía, desde las más conocidas hasta algunas que suelen pillar a todo el mundo. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['geografia'], has(/capital/)),
  },
  futbol: {
    name: 'Fútbol',
    title: 'Preguntas de fútbol con respuestas',
    desc: 'Preguntas de fútbol con respuestas: Mundiales, Champions, LaLiga, selección española y grandes jugadores como Messi o Cristiano.',
    intro:
      'Preguntas de fútbol con respuestas: Mundiales, Eurocopas, la Champions, LaLiga, estadios, la selección española y leyendas como Pelé, Maradona, Messi o Cristiano Ronaldo. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['deportes'], words(['futbol', 'mundial', 'eurocopa', 'champions', 'liga de campeones', 'laliga', 'liga espanola', 'gol\\b', 'goles', 'estadio', 'balon de oro', 'penalti', 'messi', 'cristiano', 'pele', 'maradona', 'real madrid', 'fc barcelona', 'barca', 'atletico de madrid', 'athletic', 'manchester', 'bayern', 'juventus', 'liverpool', 'camp nou', 'bernabeu', 'var\\b', 'tarjeta roja', 'iniesta', 'putellas', 'haaland', 'mbappe', 'salah', 'albiceleste', 'canarinha', 'old trafford', 'vecchia', 'mano de dios', 'metropolitano', 'villamarin', 'sanchez-pizjuan', 'san mames', 'once jugadores'], ['olimpic', 'baloncesto', 'rugby', 'tenis', 'super bowl', 'futbol americano', 'formula 1', 'piloto', 'motociclismo', 'nba'])),
  },
  animales: {
    name: 'Animales',
    title: 'Preguntas sobre animales con respuestas',
    desc: 'Preguntas sobre animales con respuestas: mamíferos, aves, insectos, crías y curiosidades del reino animal. Para niños y mayores.',
    intro:
      'Preguntas sobre animales con respuestas: cómo se llaman sus crías, qué comen, cuál es el más rápido o el más grande y muchas curiosidades del reino animal. Valen para niños y para mayores. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['general', 'ciencia'], words(['animal', 'mamifero', 'aves\\b', 'ave\\b', 'insecto', 'pez\\b', 'peces', 'reptil', 'anfibio', 'cria\\b', 'perro', 'gato', 'leon\\b', 'tigre', 'elefante', 'jirafa', 'ballena', 'delfin', 'tortuga', 'abeja', 'arana', 'pulpo', 'panda', 'koala', 'canguro', 'cebra', 'guepardo', 'pinguino', 'murcielago', 'aguila', 'halcon', 'lince', 'oso\\b', 'vaca', 'caballo', 'yegua', 'potro', 'oveja', 'cerdo', 'camaleon', 'ornitorrinco', 'avestruz', 'camello', 'dromedario', 'gusano', 'mariposa', 'rana\\b', 'lobo', 'zorro', 'cabra', 'conejo', 'gazapo', 'ternero', 'cachorro', 'lechon', 'burro', 'carnero', 'herbivor', 'omnivor', 'carnivor'])),
  },
  'cine-y-series': {
    name: 'Cine y series',
    title: 'Preguntas de cine y series con respuestas',
    desc: 'Preguntas de cine y series con respuestas: Disney, Pixar, Marvel, Star Wars, Harry Potter, directores, actores y series famosas.',
    intro:
      'Preguntas de cine y series con respuestas: películas de Disney y Pixar, superhéroes de Marvel y DC, sagas como Star Wars o Harry Potter, directores y actores españoles y series que todo el mundo ha visto. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['arte'], words(['pelicula', 'serie\\b', 'series\\b', 'actor', 'actriz', 'director', 'dirigio', 'disney', 'pixar', 'marvel', 'superheroe', 'star wars', 'harry potter', 'hogwarts', 'gandalf', 'oscar', 'premios goya', 'los goya', 'cine\\b', 'simpson', 'toy story', 'shrek', 'netflix', 'james bond', 'batman', 'spider', 'superman', 'hulk', 'thor\\b', 'iron man', 'jack sparrow', 'titanic', 'el padrino', 'studio ghibli', 'juego de tronos', 'la casa de papel', 'breaking bad', 'el juego del calamar', 'dibujos animados', 'mickey', 'el rey leon', 'cenicienta', 'sirenita', 'elsa\\b', 'bugs bunny', 'olaf', 'woody', 'buzz', 'parque jurasico', 'indiana jones', 'darth vader', 'piratas del caribe', 'bollywood', 'que la fuerza'])),
  },
  musica: {
    name: 'Música',
    title: 'Preguntas de música con respuestas',
    desc: 'Preguntas de música con respuestas: grupos, cantantes, compositores clásicos, instrumentos y estilos musicales. Juega gratis.',
    intro:
      'Preguntas de música con respuestas: grupos y cantantes míticos, estrellas actuales, compositores clásicos, ópera, instrumentos y estilos como el jazz, el reggae o el flamenco. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['arte'], words(['cancion', 'canciones', 'cantante', 'canto\\b', 'grupo', 'compuso', 'compositor', 'sinfonia', 'opera\\b', 'instrumento', 'guitarra', 'piano', 'violin', 'teclas', 'cuerdas', 'musica', 'musical', 'jazz', 'reggae', 'tango', 'samba', 'flamenco', 'sevillanas', 'beatles', 'queen\\b', 'abba', 'rock', 'pop\\b', 'bob marley', 'shakira', 'rosalia', 'adele', 'taylor swift', 'mozart', 'beethoven', 'vivaldi', 'chaikovski', 'verdi', 'ravel', 'manuel de falla', 'joaquin rodrigo', 'tenor\\b', 'soprano', 'notas', 'elvis', 'michael jackson', 'jimi hendrix', 'placido domingo', 'montserrat caballe', 'eurovision'], ['poema', 'escribio', 'pelicula'])),
  },
  literatura: {
    name: 'Literatura',
    title: 'Preguntas de literatura con respuestas',
    desc: 'Preguntas de literatura con respuestas: El Quijote, García Lorca, Shakespeare, novelas famosas, poetas y escritores españoles.',
    intro:
      'Preguntas de literatura con respuestas: del Quijote y el Siglo de Oro a la Generación del 27, Shakespeare, los grandes novelistas rusos, la literatura hispanoamericana y los libros juveniles más famosos. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['arte'], words(['escribio', 'escritor', 'novela', 'libro', 'poeta', 'poema', 'autor', 'obra de teatro', 'cuento', 'quijote', 'cervantes', 'lorca', 'machado', 'becquer', 'shakespeare', 'tolkien', 'rowling', 'lazarillo', 'celestina', 'cantar de mio cid', 'dulcinea', 'rocinante', 'sherlock', 'poirot', 'dracula', 'frankenstein', 'principito', 'homero', 'iliada', 'odisea', 'dante', 'garcia marquez', 'neruda', 'borges', 'delibes', 'galdos', 'unamuno', 'quevedo', 'lope de vega', 'calderon', 'zorrilla', 'generacion del'], ['pelicula', 'harry potter', 'hogwarts', 'gandalf'])),
  },
  'cuerpo-humano': {
    name: 'Cuerpo humano',
    title: 'Preguntas sobre el cuerpo humano con respuestas',
    desc: 'Preguntas sobre el cuerpo humano con respuestas: huesos, órganos, sangre, músculos, sentidos y vitaminas. Aprende jugando.',
    intro:
      'Preguntas sobre el cuerpo humano con respuestas: cuántos huesos tenemos, cuál es el órgano más grande, para qué sirve cada parte del cuerpo, la sangre, los músculos, los sentidos y las vitaminas. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['ciencia'], words(['cuerpo', 'hueso', 'organo', 'sangre', 'musculo', 'diente', 'vitamina', 'corazon', 'pulmon', 'higado', 'rinon', 'cerebro', 'cerebelo', 'piel\\b', 'ojo\\b', 'iris\\b', 'oido', 'olfato', 'sentido', 'cromosoma', 'plaquetas', 'globulos', 'aorta', 'femur', 'pancreas', 'alveolo', 'escorbuto', 'calcio', 'glute', 'respira', 'bombea', 'craneo', 'bilis'], ['simbolo quimico', 'energia'])),
  },
  espacio: {
    name: 'El espacio',
    title: 'Preguntas sobre el espacio y los planetas con respuestas',
    desc: 'Preguntas sobre el espacio con respuestas: planetas, el Sol, la Luna, estrellas, galaxias, astronautas y misiones espaciales.',
    intro:
      'Preguntas sobre el espacio con respuestas: los planetas del sistema solar, el Sol y la Luna, estrellas y galaxias, eclipses, astronautas y las misiones espaciales más famosas. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: (q, cat) => ['ciencia', 'historia'].includes(cat) && words(['planeta', 'luna\\b', 'sol\\b', 'estrella', 'galaxia', 'via lactea', 'astronauta', 'cosmonauta', 'espacio', 'espacial', 'nasa', 'apolo', 'sputnik', 'eclipse', 'anillos', 'marte', 'jupiter', 'saturno', 'venus', 'neptuno', 'pluton', 'telescopio', 'james webb', 'perseverance', 'laika', 'ganimedes', 'satelite', 'gagarin', 'armstrong', 'tereshkova', 'transbordador'], ['rey', 'vitamina', 'placas', 'gotas de lluvia', 'dios principal'])(q),
  },
  'preguntas-trampa': {
    name: 'Preguntas trampa',
    title: 'Preguntas trampa y capciosas con respuestas',
    desc: 'Preguntas trampa y capciosas con respuestas para pillar a tus amigos: acertijos rápidos que casi todo el mundo falla. ¿Cuántas aciertas?',
    intro:
      'Preguntas trampa con respuestas: acertijos cortos que parecen fáciles pero esconden un truco. Son perfectas para una cena, un viaje en coche o para pillar a tus amigos. Léelas en voz alta, deja que contesten rápido… y luego toca «Ver respuesta».',
    filter: (q) => q.tag === 'trampa',
  },
  halloween: {
    name: 'Halloween',
    title: 'Preguntas de Halloween con respuestas',
    desc: 'Preguntas de Halloween con respuestas: origen de la fiesta, Todos los Santos, Día de Muertos, monstruos, brujas y películas de miedo.',
    intro:
      'Preguntas de Halloween con respuestas: de dónde viene la fiesta, cómo se celebra Todos los Santos en España, el Día de Muertos de México, vampiros, brujas, hombres lobo y películas de miedo. Ideales para una fiesta de disfraces o para clase. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: (q) => q.tag === 'halloween' || /halloween|dracula|frankenstein|todos los santos/.test(norm(`${q.text} ${q.correct}`)),
  },
  navidad: {
    name: 'Navidad',
    title: 'Preguntas de Navidad con respuestas',
    desc: 'Preguntas de Navidad con respuestas: Reyes Magos, uvas de Nochevieja, Lotería, villancicos, turrón y tradiciones de España y del mundo.',
    intro:
      'Preguntas de Navidad con respuestas: los Reyes Magos, las uvas y las campanadas, la Lotería de Navidad, los villancicos, el turrón, el belén y las tradiciones de cada rincón de España y del mundo. Perfectas para la cena de Nochebuena o para jugar en familia. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: (q) => q.tag === 'navidad' || /navidad|nochebuena|nochevieja|reyes magos|papa noel|villancico|turron/.test(norm(`${q.text} ${q.correct}`)),
  },
  // Racimo «trivial» (plan SEO): títulos con «trivial» e intro con enlace a la portada ([[ancla]] → <a href="/">).
  'trivial-de-nochevieja': {
    name: 'Trivial de Nochevieja',
    title: 'Trivial de Nochevieja y Año Nuevo con respuestas',
    desc: 'Trivial de Nochevieja y Año Nuevo con respuestas: uvas y campanadas de la Puerta del Sol, Concierto de Viena, San Silvestre y costumbres del mundo.',
    intro:
      'Un trivial de Nochevieja y Año Nuevo para jugar mientras esperáis las campanadas: el reloj de la Puerta del Sol, las uvas, los cuartos, el Concierto de Año Nuevo de Viena, la San Silvestre y cómo se recibe el año en otros países. Leed las preguntas en voz alta y apuntad quién acierta más antes de las doce. Y cuando acabéis, seguid con nuestro [[trivial online gratis]] desde el móvil.',
    filter: (q) => q.tag === 'nochevieja' || /nochevieja|ano nuevo|campanadas|san silvestre/.test(norm(`${q.text} ${q.correct}`)),
  },
  'trivial-de-reyes-magos': {
    name: 'Trivial de Reyes',
    title: 'Trivial de Reyes Magos con respuestas',
    desc: 'Trivial de Reyes Magos con respuestas: oro, incienso y mirra, el roscón, la cabalgata, la Epifanía y tradiciones del 6 de enero en España y el mundo.',
    intro:
      'Un trivial de Reyes Magos con respuestas para la merienda del roscón o para la espera de la cabalgata: lo que cuenta el Evangelio, los regalos de Melchor, Gaspar y Baltasar, el haba, el carbón y cómo se celebra el 6 de enero en Italia, Francia o México. Sirve para niños y mayores, porque mezcla preguntas fáciles con otras muy difíciles. Si os sabe a poco, jugad a nuestro [[trivial online gratis]] contra otros jugadores.',
    // La pregunta del roscón está repetida con otras palabras en general.json: se muestra solo una.
    filter: (q) => (q.tag === 'reyes' || /reyes magos|roscon|cabalgata/.test(norm(`${q.text} ${q.correct}`))) && q.text !== '¿Qué se esconde tradicionalmente dentro del roscón de Reyes?',
  },
  'trivial-de-peliculas-de-navidad': {
    name: 'Trivial de películas de Navidad',
    title: 'Trivial de películas de Navidad con respuestas',
    desc: 'Trivial de películas de Navidad con respuestas: Solo en casa, ¡Qué bello es vivir!, Elf, El Grinch, Love Actually, Klaus y clásicos españoles como Plácido.',
    intro:
      'Un trivial de películas de Navidad con respuestas para la sobremesa o para elegir qué ver esta noche: de «¡Qué bello es vivir!» y «Solo en casa» a «Elf», «Love Actually», «Klaus» y clásicos españoles como «Plácido» o «La gran familia». Hay preguntas fáciles para los peques y otras solo para cinéfilos. Cuando acabéis, echad una partida a nuestro [[trivial online gratis]] con preguntas de todas las categorías.',
    filter: (q) => q.tag === 'cine-navidad',
  },
  'trivial-de-navidad-en-el-mundo': {
    name: 'Trivial de Navidad en el mundo',
    title: 'Trivial de Navidad en el mundo con respuestas',
    desc: 'Trivial de Navidad en el mundo con respuestas: KFC en Japón, Krampus, Sinterklaas, la Wigilia polaca, las posadas mexicanas y dulces navideños de cada país.',
    intro:
      'Un trivial de Navidad en el mundo con respuestas para descubrir cómo se celebra fuera de España: el pollo frito de Japón, el Krampus de Austria, Sinterklaas en los Países Bajos, la Wigilia polaca, las posadas de México o la Navidad en la playa de Australia. Leed las preguntas en voz alta y a ver quién ha viajado más sin salir de casa. Y si queréis seguir, jugad a nuestro [[trivial online gratis]] contra otros jugadores.',
    filter: (q) => q.tag === 'navidad-mundo',
  },
  'trivial-de-villancicos': {
    name: 'Trivial de villancicos',
    title: 'Trivial de villancicos y canciones de Navidad con respuestas',
    desc: 'Trivial de villancicos y canciones de Navidad con respuestas: zambomba, Noche de paz, El tamborilero, Mariah Carey, Wham!, Feliz Navidad y El cascanueces.',
    intro:
      'Un trivial de villancicos y canciones de Navidad con respuestas para afinar el oído entre turrón y turrón: de la zambomba, la botella de anís y los villancicos de siempre a «Blanca Navidad», «Last Christmas», «Feliz Navidad» o «All I Want for Christmas Is You». Hay preguntas para quien solo canta en Nochebuena y otras para melómanos de verdad. Si os quedáis con ganas de más, echad una partida a nuestro [[trivial online gratis]] con preguntas de todas las categorías.',
    filter: (q) => q.tag === 'villancicos',
  },
  'trivial-de-navidad-para-ninos': {
    name: 'Trivial de Navidad para niños',
    title: 'Trivial de Navidad para niños con respuestas',
    desc: 'Trivial de Navidad para niños con respuestas: Papá Noel, los renos, el belén, el muñeco de nieve, el calendario de Adviento y los dulces navideños.',
    intro:
      'Un trivial de Navidad para niños con preguntas fáciles y sus respuestas: Papá Noel y sus renos, el belén, el árbol, el muñeco de nieve, el calendario de Adviento y los dulces de estas fiestas. Es ideal para jugar en familia durante las vacaciones o en clase antes de Reyes: un adulto lee la pregunta, los peques piensan y luego se toca «Ver respuesta». Y cuando acabéis, podéis seguir con nuestro [[trivial online gratis]] desde el móvil o la tablet.',
    filter: (q) => q.tag === 'navidad-ninos',
  },
  mitologia: {
    name: 'Mitología',
    title: 'Preguntas de mitología con respuestas',
    desc: 'Preguntas de mitología griega, romana, nórdica y egipcia con respuestas: dioses, héroes, monstruos y leyendas.',
    intro:
      'Preguntas de mitología con respuestas: los dioses del Olimpo y sus nombres romanos, héroes como Aquiles, Hércules o Ulises, monstruos como Medusa o el Minotauro, y los dioses nórdicos y egipcios. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: (q) => q.tag === 'mitologia' || words(['mitolog', 'zeus', 'poseidon', 'atenea', 'afrodita', 'hades', 'aquiles', 'hercules', 'heracles', 'ulises', 'odisea', 'iliada', 'minotauro', 'medusa', 'pegaso', 'olimpo', 'odin', 'loki', 'valhalla', 'anubis', 'osiris', 'romulo'])(q),
  },
  inventos: {
    name: 'Inventos',
    title: 'Preguntas de inventos e inventores con respuestas',
    desc: 'Preguntas sobre inventos e inventores con respuestas: la imprenta, el teléfono, la bombilla, el avión, internet e inventos españoles.',
    intro:
      'Preguntas sobre inventos e inventores con respuestas: quién inventó la imprenta, el teléfono, la bombilla, el avión o internet, y los grandes inventos españoles como la fregona, el submarino o el autogiro. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: (q) => q.tag === 'inventos' || words(['invent', 'patent', 'descubri'], ['asesino', 'oceano'])(q),
  },
  'geografia-de-espana': {
    name: 'Geografía de España',
    title: 'Preguntas de geografía de España con respuestas',
    desc: 'Preguntas de geografía de España con respuestas: comunidades autónomas, provincias, capitales, ríos, montañas e islas.',
    intro:
      'Preguntas de geografía de España con respuestas: comunidades autónomas y sus capitales, provincias, ríos como el Ebro o el Tajo, montañas, islas y ciudades. Muy útiles para repasar para el colegio o las oposiciones. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['geografia'], (q) => /espan|madrid|comunidad|provincia|canarias|baleares|andaluc|castilla|cataluna|galicia|asturias|ebro|tajo|duero|guadalquivir|teide|pirineos|cantabr|navarra|aragon|extremadura|murcia|valencia|rioja|vasco|bilbao|sevilla|toledo|granada/.test(norm(`${q.text} ${q.correct}`))),
  },
  'historia-antigua': {
    name: 'Historia antigua',
    title: 'Preguntas de historia antigua con respuestas',
    desc: 'Preguntas de historia antigua con respuestas: Egipto, Grecia, Roma, faraones, emperadores, pirámides y grandes batallas.',
    intro:
      'Preguntas de historia antigua con respuestas: el Egipto de los faraones y las pirámides, la Grecia de Atenas y Esparta, y Roma desde su fundación hasta el Imperio. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['historia', 'arte', 'general', 'geografia'], words(['romano', 'romana', 'roma\\b', 'grecia', 'griego', 'griega', 'cesar', 'augusto', 'atenas', 'esparta', 'egipt', 'faraon', 'piramide', 'cleopatra', 'alejandro magno', 'tutankamon', 'coliseo', 'pompeya', 'hispania', 'cartago', 'anibal'], ['papa', 'iglesia', 'capital', 'equipo', 'numero', 'tratado', 'continente', 'pintor', 'pinto', 'arquitecto'])),
  },
  pintura: {
    name: 'Pintura y museos',
    title: 'Preguntas de pintura y arte con respuestas',
    desc: 'Preguntas de pintura con respuestas: Velázquez, Goya, Picasso, Dalí, Da Vinci, Van Gogh, cuadros famosos y museos.',
    intro:
      'Preguntas de pintura con respuestas: quién pintó los cuadros más famosos, en qué museo están y los grandes pintores españoles y del mundo, de Velázquez y Goya a Picasso, Dalí, Da Vinci o Van Gogh. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['arte', 'general', 'historia'], words(['pinto', 'pintor', 'pintora', 'pintura', 'cuadro', 'museo', 'lienzo', 'escultur', 'velazquez', 'goya', 'picasso', 'dali\\b', 'miro\\b', 'van gogh', 'da vinci', 'gioconda', 'mona lisa', 'meninas', 'guernica', 'prado', 'louvre'], ['premios'])),
  },
  tecnologia: {
    name: 'Tecnología',
    title: 'Preguntas de tecnología e internet con respuestas',
    desc: 'Preguntas de tecnología con respuestas: internet, ordenadores, móviles, videojuegos, redes sociales y grandes empresas tecnológicas.',
    intro:
      'Preguntas de tecnología con respuestas: internet y las redes sociales, ordenadores y móviles, videojuegos y consolas, y las empresas que lo cambiaron todo. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: words(['internet', 'ordenador', 'movil', 'smartphone', 'app\\b', 'aplicacion', 'google', 'apple', 'microsoft', 'facebook', 'amazon', 'videojuego', 'consola', 'nintendo', 'playstation', 'software', 'wifi', 'correo electronico', 'robot', 'inteligencia artificial', 'www', 'tecnolog', 'byte', 'bits?\\b', 'informatic', 'red social', 'redes sociales', 'tiktok', 'instagram', 'youtube', 'whatsapp', 'minecraft', 'tetris', 'mario\\b'], ['tipos moviles', 'amazonas', 'rio\\b', 'vargas llosa', 'orellana']),
  },
  matematicas: {
    name: 'Matemáticas',
    title: 'Preguntas de matemáticas y lógica con respuestas',
    desc: 'Preguntas de matemáticas y lógica con respuestas: cálculo mental, números romanos, geometría y problemas rápidos.',
    intro:
      'Preguntas de matemáticas y lógica con respuestas: cálculo mental, fracciones y porcentajes, números romanos, geometría y pequeños problemas para pensar rápido. Toca «Ver respuesta» para comprobar si has acertado.',
    filter: inCats(['general', 'ciencia'], (q) => /(\bcuanto es\b|\bnumeros?\b|\bsuma\b|\braiz\b|\bimpar\b|\bprimo\b|\bmultiplic|\bdivid|\bporcentaje|\bgeometr|\btriangulo|\bcirculo|\bangulo|\bpi\b|\becuacion|\bfraccion|\bromano|\blados\b|\bhexagono|\boctogono|\bpentagono|\bdocena|\bcentena|\bmillon)/.test(norm(`${q.text} ${q.correct}`)) && !/emergencia|mala suerte|personas|supercontinente|planta/.test(norm(q.text))),
  },
};
// Selección fija de 100 preguntas variadas (mismo orden siempre, para que la página no cambie).
const pick100 = new Set();
THEMES['100-preguntas-de-cultura-general'] = {
  name: '100 preguntas',
  title: '100 preguntas de cultura general y sus respuestas',
  desc: '100 preguntas de cultura general y sus respuestas, con cuatro opciones y de fáciles a difíciles: historia de España y del mundo, geografía, ciencia, arte y deportes.',
  intro:
    'Aquí tienes 100 preguntas de cultura general con sus respuestas y cuatro opciones en cada una, mezclando todas las categorías: historia de España y del mundo, geografía, ciencia, arte y literatura, deportes y curiosidades. Van de más fáciles a más difíciles, así que sirven tanto para un trivial en familia como para medir tu nivel. Apunta cuántas aciertas y, al final, compara tu resultado con el de tus amigos.',
  filter: (q) => pick100.has(q.text),
};
const MIN_THEME = 20;

// Principio del título («Trivial de historia: 230+ preguntas con respuestas») de las páginas por temas que el
// 31-dic-2026 no tenían impresiones en Search Console. Las que ya las tienen (general, 100 preguntas, fáciles,
// Navidad) conservan su título; «difíciles» y «preguntas trampa» también, porque nadie busca «trivial de…» para ellas.
const TRIVIAL_LEAD = {
  historia: 'Trivial de historia',
  geografia: 'Trivial de geografía',
  ciencia: 'Trivial de ciencia',
  arte: 'Trivial de arte y literatura',
  deportes: 'Trivial de deportes',
  'para-ninos': 'Trivial para niños',
  espana: 'Trivial de España',
  'historia-de-espana': 'Trivial de historia de España',
  capitales: 'Trivial de capitales del mundo',
  futbol: 'Trivial de fútbol',
  animales: 'Trivial de animales',
  'cine-y-series': 'Trivial de cine y series',
  musica: 'Trivial de música',
  literatura: 'Trivial de literatura',
  'cuerpo-humano': 'Trivial del cuerpo humano',
  espacio: 'Trivial del espacio y los planetas',
  halloween: 'Trivial de Halloween',
  mitologia: 'Trivial de mitología',
  inventos: 'Trivial de inventos e inventores',
  'geografia-de-espana': 'Trivial de geografía de España',
  'historia-antigua': 'Trivial de historia antigua',
  pintura: 'Trivial de pintura y arte',
  tecnologia: 'Trivial de tecnología e internet',
  matematicas: 'Trivial de matemáticas y lógica',
};

const LEVELS = { 1: 'Preguntas fáciles', 2: 'Preguntas de dificultad media', 3: 'Preguntas difíciles' };

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Intro con enlaces a la portada: «[[trivial online gratis]]» → <a href="/">trivial online gratis</a>.
const introHtml = (t) => esc(t).replace(/\[\[([^\]]+)\]\]/g, '<a href="/">$1</a>');

// Orden fijo de las opciones (para que la correcta no sea siempre la primera y la página no cambie).
function shuffledOptions(q) {
  const opts = [q.correct, ...q.wrong];
  const seed = crypto.createHash('md5').update(q.text).digest();
  for (let i = opts.length - 1; i > 0; i--) {
    const j = seed[i] % (i + 1);
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return opts;
}

let cache = null;
const hashOf = (t) => crypto.createHash('md5').update(t).digest('hex');
function load() {
  if (cache) return cache;
  cache = {};
  for (const cat of ORDER) {
    const list = JSON.parse(fs.readFileSync(path.join(DIR, `${cat}.json`), 'utf8'));
    cache[cat] = list.map(([text, correct, wrong, difficulty, explanation, tag]) => ({ text, correct, wrong, difficulty: difficulty || 2, explanation, tag: tag || null }));
  }
  // 100 preguntas: por cada categoría, 17 (8 fáciles, 6 medias, 3 difíciles) elegidas por hash; se recorta a 100.
  const quota = { 1: 8, 2: 6, 3: 3 };
  const chosen = [];
  for (const cat of ORDER) {
    for (const level of [1, 2, 3]) {
      const qs = cache[cat].filter((q) => q.difficulty === level && q.tag !== 'trampa').sort((a, b) => (hashOf(a.text) < hashOf(b.text) ? -1 : 1));
      chosen.push(...qs.slice(0, quota[level]));
    }
  }
  chosen.sort((a, b) => (hashOf(a.text) < hashOf(b.text) ? -1 : 1)).slice(0, 100).forEach((q) => pick100.add(q.text));
  return cache;
}

// JSON-LD: datos estructurados para Google (no se ejecuta; la CSP no lo bloquea).
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function layout({ title, description, canonical, body, jsonld = [] }) {
  const origin = canonical.replace(/^(https?:\/\/[^/]+).*$/, '$1');
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#1b1035">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonical)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_ES">
  <meta property="og:site_name" content="Yo Soy Listo">
  <meta property="og:image" content="${esc(origin)}/img/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  ${jsonld.map(ld).join('\n  ')}
  <link rel="icon" href="/img/favicon-48.png" type="image/png" sizes="48x48">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <div class="container">
    <header class="site-header">
      <a class="logo" href="/" aria-label="Yo Soy Listo · Inicio"><img src="/img/logo.webp" alt="Yo Soy Listo" width="900" height="580"></a>
      <a class="me-chip" href="/">🎮 Jugar</a>
    </header>
${body}
    <footer class="site-footer">© Yo Soy Listo · <a href="/preguntas">Preguntas con respuestas</a> · <a href="/test-de-cultura-general">Test de cultura general</a> · <a href="/trivial-online-con-amigos">Trivial con amigos</a> · <a href="/actualidad">Actualidad</a> · <a href="/privacidad">Privacidad</a></footer>
  </div>
<script src="/js/visit.js" defer></script>
</body>
</html>`;
}

function catLinks(current) {
  return `<nav class="qa-cats" aria-label="Categorías">${ORDER.map(
    (c) => `<a href="/preguntas/${c}"${c === current ? ' aria-current="page"' : ''}>${esc(CATS[c].name)}</a>`
  ).join('')}</nav>`;
}

function cta(cat) {
  return `<section class="card qa-cta">
      <h2>¿Te atreves a jugar de verdad?</h2>
      <p>En Yo Soy Listo respondes contra el reloj y contra otros jugadores: conquista el mapa de España, reta a un amigo a un duelo o haz el reto diario. Gratis y desde el móvil.</p>
      <a class="btn" href="/blitz${cat ? `?cat=${cat}` : ''}">⚡ Jugar${cat ? ` a ${esc(CATS[cat].name.toLowerCase())}` : ''} (60 segundos)</a>
      <a class="btn btn-secondary" href="/test-de-cultura-general">📝 Hacer el test de cultura general</a>
      <a class="btn btn-secondary" href="/conquista">🏰 Conquistar España</a>
    </section>`;
}

const crumbs = (base, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: base + url })),
});

function indexPage(base) {
  const qs = load();
  const total = ORDER.reduce((s, c) => s + qs[c].length, 0);
  const cards = ORDER.map((c) => {
    const sample = qs[c].find((q) => q.difficulty === 1) || qs[c][0];
    return `<a class="card qa-cat-card" href="/preguntas/${c}">
        <strong>${esc(CATS[c].title)}</strong>
        <span>${qs[c].length} preguntas · Ej.: «${esc(sample.text)}»</span>
      </a>`;
  }).join('\n      ');
  const body = `    <main>
      <section class="card prose qa-head">
        <h1>Preguntas de trivial con respuestas para jugar</h1>
        <p>Más de ${(Math.floor(total / 100) * 100).toLocaleString('es-ES')} preguntas de trivial con sus respuestas y cuatro opciones, para jugar en casa, en clase o con amigos. Están divididas por categorías, por temas y por dificultad: elige una, lee las preguntas en voz alta y toca «Ver respuesta» para comprobar quién acierta. Cuando estés listo, demuestra lo que sabes jugando online.</p>
      </section>
      ${cards}
      <section class="card qa-head"><h2>Por temas</h2>${themeLinks(null)}</section>
      ${cta(null)}
    </main>`;
  return layout({
    title: 'Preguntas de trivial con respuestas para jugar, por categorías · Yo Soy Listo',
    description: `Más de ${(Math.floor(total / 100) * 100).toLocaleString('es-ES')} preguntas de trivial (o trivia) con respuestas para jugar: cultura general, historia, geografía, ciencia, arte y deportes. Gratis.`,
    canonical: `${base}/preguntas`,
    body,
    jsonld: [
      crumbs(base, [['Inicio', '/'], ['Preguntas con respuestas', '/preguntas']]),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Preguntas de trivial con respuestas',
        itemListElement: [...ORDER, ...activeThemes()].map((slug, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: (CATS[slug] || THEMES[slug]).title,
          url: `${base}/preguntas/${slug}`,
        })),
      },
    ],
  });
}

function themeQuestions(slug) {
  const t = THEMES[slug];
  const all = load();
  const seen = new Set();
  const out = [];
  for (const cat of ORDER) {
    for (const q of all[cat]) {
      if (!seen.has(q.text) && t.filter(q, cat)) {
        seen.add(q.text);
        out.push(q);
      }
    }
  }
  return out;
}

const activeThemes = () => Object.keys(THEMES).filter((slug) => themeQuestions(slug).length >= MIN_THEME);

function themeLinks(current) {
  return `<nav class="qa-cats" aria-label="Temas">${activeThemes()
    .map((t) => `<a href="/preguntas/${t}"${t === current ? ' aria-current="page"' : ''}>${esc(THEMES[t].name)}</a>`)
    .join('')}</nav>`;
}

function categoryPage(base, cat) {
  const isTheme = !CATS[cat];
  const info = isTheme ? THEMES[cat] : CATS[cat];
  const list = isTheme ? themeQuestions(cat) : load()[cat];
  let n = 0;
  const sections = [1, 2, 3]
    .map((level) => {
      const qs = list.filter((q) => q.difficulty === level);
      if (!qs.length) return '';
      const items = qs
        .map((q) => {
          n += 1;
          const opts = shuffledOptions(q)
            .map((o) => `<li>${esc(o)}</li>`)
            .join('');
          const expl = q.explanation ? ` <span class="qa-expl">${esc(q.explanation)}</span>` : '';
          return `<li class="qa-item"><p class="qa-q"><span class="qa-n">${n}.</span> ${esc(q.text)}</p><ol class="qa-opts" type="a">${opts}</ol><details><summary>Ver respuesta</summary><p class="qa-a">✅ <strong>${esc(q.correct)}</strong>.${expl}</p></details></li>`;
        })
        .join('\n');
      return `<section class="card qa-level"><h2>${LEVELS[level]} (${qs.length})</h2><ol class="qa-list">\n${items}\n</ol></section>`;
    })
    .join('\n');
  const body = `    <main>
      <section class="card prose qa-head">
        <p class="qa-crumbs"><a href="/preguntas">Preguntas con respuestas</a> › ${esc(info.name)}</p>
        <h1>${esc(info.title)} (${list.length})</h1>
        <p>${introHtml(info.intro)}</p>
        ${catLinks(isTheme ? null : cat)}
        ${themeLinks(isTheme ? cat : null)}
      </section>
      ${sections}
      ${cta(isTheme ? null : cat)}
    </main>`;
  // Título pensado para el clic: «125 preguntas de arte con respuestas (fáciles y difíciles)».
  const count = list.length >= 100 ? Math.floor(list.length / 10) * 10 : list.length;
  const levels = new Set(list.map((q) => q.difficulty));
  const tail = levels.has(1) && levels.has(3) ? ' (fáciles y difíciles)' : '';
  // Las páginas por temas que aún no tienen impresiones en Google llevan «Trivial de…» delante (TRIVIAL_LEAD).
  const lead = TRIVIAL_LEAD[cat]
    ? `${TRIVIAL_LEAD[cat]}: ${count}${list.length > count ? '+' : ''} preguntas con respuestas`
    : /^\d/.test(info.title)
    ? info.title
    : /^Trivial /.test(info.title)
    ? `${info.title}: ${count}${list.length > count ? '+' : ''} preguntas`
    : `${count}${list.length > count ? '+' : ''} ${info.title.charAt(0).toLowerCase()}${info.title.slice(1)}`;
  const quiz = {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: info.title,
    about: { '@type': 'Thing', name: info.name },
    inLanguage: 'es',
    educationalLevel: levels.has(1) && levels.has(3) ? 'Fácil a difícil' : levels.has(1) ? 'Fácil' : 'Difícil',
    hasPart: list.slice(0, 60).map((q) => ({
      '@type': 'Question',
      eduQuestionType: 'Multiple choice',
      text: q.text,
      acceptedAnswer: { '@type': 'Answer', text: q.correct },
      suggestedAnswer: q.wrong.map((w) => ({ '@type': 'Answer', text: w })),
    })),
  };
  return layout({
    title: TRIVIAL_LEAD[cat] ? lead : `${lead}${tail}`,
    description: `${info.desc} ${count} preguntas con soluciones, gratis.`,
    canonical: `${base}/preguntas/${cat}`,
    body,
    jsonld: [crumbs(base, [['Inicio', '/'], ['Preguntas con respuestas', '/preguntas'], [info.name, `/preguntas/${cat}`]]), quiz],
  });
}

// Test interactivo de cultura general (20 preguntas). Cambia cada día; ?s= da otra tanda.
const TEST_CATS = { '': 'cultura general', ...Object.fromEntries(ORDER.filter((c) => c !== 'general').map((c) => [c, CATS[c].name.toLowerCase()])) };
function testQuestions(cat, seed) {
  const all = load();
  const pool = (cat ? all[cat] : ORDER.flatMap((c) => all[c])).filter((q) => q.tag !== 'trampa');
  const order = (q) => hashOf(seed + q.text);
  const by = (level, n) => pool.filter((q) => q.difficulty === level).sort((a, b) => (order(a) < order(b) ? -1 : 1)).slice(0, n);
  return [...by(1, 8), ...by(2, 8), ...by(3, 4)].map((q) => ({ t: q.text, o: shuffledOptions(q), a: q.correct, e: q.explanation || null }));
}
function testPage(base, cat = '', seedParam = '') {
  const topic = TEST_CATS[cat];
  const today = new Date().toISOString().slice(0, 10);
  const seed = String(seedParam || today).slice(0, 20);
  const qs = testQuestions(cat, seed);
  const url = `/test-de-cultura-general${cat ? `/${cat}` : ''}`;
  const name = cat ? `Test de ${topic}` : 'Test de cultura general';
  const others = Object.keys(TEST_CATS)
    .filter((c) => c !== cat)
    .map((c) => `<a href="/test-de-cultura-general${c ? `/${c}` : ''}">${esc(c ? `Test de ${TEST_CATS[c]}` : 'Test de cultura general')}</a>`)
    .join('');
  const body = `    <main>
      <section class="card prose qa-head">
        <p class="qa-crumbs"><a href="/preguntas">Preguntas con respuestas</a> › ${esc(name)}</p>
        <h1>${esc(name)}: 20 preguntas con respuestas</h1>
        <p>¿Cuánto sabes de ${esc(topic)}? Responde estas 20 preguntas tipo test, de fáciles a difíciles, solo y sin cronómetro, y al final verás tu nota sobre 20. Cada día hay una tanda nueva, y puedes pedir otra cuando quieras. Es gratis y no hace falta registrarse.</p>
      </section>
      <section class="card test-box" id="test" data-url="${esc(url)}">
        <noscript><p>Activa JavaScript para hacer el test, o mira las <a href="/preguntas${cat ? `/${cat}` : ''}">preguntas con respuestas</a>.</p></noscript>
      </section>
      <script type="application/json" id="test-data">${JSON.stringify(qs).replace(/</g, '\\u003c')}</script>
      <section class="card prose">
        <h2>¿Cómo funciona el test?</h2>
        <p>Son 20 preguntas con cuatro respuestas posibles: 8 fáciles, 8 de dificultad media y 4 difíciles. Al elegir una respuesta verás al momento si has acertado y, en muchas, una pequeña explicación. Al terminar tendrás tu puntuación y podrás compartirla para retar a tus amigos.</p>
        <h2>¿Qué nota es buena?</h2>
        <p>Si aciertas 10 o más, tienes un buen nivel de ${esc(topic)}. A partir de 15 estás muy por encima de lo normal, y con 18 o más… eres listo de verdad.</p>
        <h2>Más tests</h2>
        <nav class="qa-cats" aria-label="Más tests">${others}</nav>
      </section>
      ${cta(cat || null)}
    </main>
    <script src="/js/test.js"></script>`;
  return layout({
    title: `${name} online: 20 preguntas con nota final · Yo Soy Listo`,
    description: `${name} gratis, solo y sin cronómetro: 20 preguntas con respuestas, de fáciles a difíciles, y tu nota al final. Tanda nueva cada día.`,
    canonical: `${base}${url}`,
    body,
    jsonld: [
      crumbs(base, [['Inicio', '/'], ['Preguntas con respuestas', '/preguntas'], [name, url]]),
      {
        '@context': 'https://schema.org',
        '@type': 'Quiz',
        name: `${name}: 20 preguntas`,
        about: { '@type': 'Thing', name: topic },
        inLanguage: 'es',
        isAccessibleForFree: true,
      },
    ],
  });
}
const TEST_PATHS = Object.keys(TEST_CATS).map((c) => `/test-de-cultura-general${c ? `/${c}` : ''}`);

// «Trivial online con amigos»: las tres formas de jugar con amigos, cada una con su botón (texto aprobado el 1-ene-2027).
const FRIENDS_PATH = '/trivial-online-con-amigos';
const PLAY_URL = 'https://play.google.com/store/apps/details?id=es.yosoylisto.app';
const FRIENDS_FAQ = [
  ['¿Hay que registrarse o instalar algo?', 'No. Se juega en el navegador del móvil o del ordenador. Si preferís app, está en Google Play para Android.'],
  ['¿Cuántos podemos jugar?', 'Dos en el duelo, tres en la Conquista y hasta ocho en la sala privada.'],
  ['¿Se puede jugar a distancia?', 'Sí. Cada uno juega desde su móvil, estéis en la misma mesa o en una videollamada.'],
  ['¿Es gratis?', 'Sí.'],
];
function friendsPage(base) {
  const faq = FRIENDS_FAQ.map(([q, a]) => `<h3>${esc(q)}</h3>\n        <p>${esc(a).replace('Google Play', `<a href="${PLAY_URL}">Google Play</a>`)}</p>`).join('\n        ');
  const body = `    <main>
      <section class="card prose qa-head">
        <h1>Trivial online con amigos</h1>
        <p>Tres formas de jugar al trivial con tus amigos, cada uno desde su móvil y sin instalar nada. Eliges una, mandas el enlace por WhatsApp y empezáis. Es gratis y no hace falta cuenta.</p>
      </section>
      <section class="card prose">
        <h2>👥 Sala privada: hasta 8 jugadores</h2>
        <p>Creas la sala y compartes el código o el enlace. Elegís la categoría y cuántas preguntas, y jugáis todos a la vez las mismas. Si falta gente, podéis añadir bots. Va bien para una cena, una clase o una videollamada.</p>
        <a class="btn" href="/sala?crear=1">Crear sala</a>
        <p class="or">¿Ya tienes un código?</p>
        <form class="join-row" action="/sala" method="get">
          <input type="text" name="c" maxlength="5" pattern="[A-Za-z0-9]{5}" title="El código tiene 5 letras o números" placeholder="CÓDIGO" autocomplete="off" autocapitalize="characters" aria-label="Código de la sala" required>
          <button class="btn" type="submit">Entrar</button>
        </form>
      </section>
      <section class="card prose">
        <h2>⚔️ Duelo: tú contra un amigo</h2>
        <p>Las mismas preguntas para los dos. Gana quien acierte más y más rápido. Le mandas el enlace y el duelo empieza en cuanto entra.</p>
        <a class="btn" href="/duelo?amigo=1">⚔️ Retar a un amigo</a>
      </section>
      <section class="card prose">
        <h2>🏰 Conquista de España: tú y dos amigos</h2>
        <p>Os repartís el mapa y os quitáis territorios a golpe de pregunta. Pasas el enlace y la partida empieza sola cuando estáis los tres. Si sois dos, se puede completar con un bot.</p>
        <a class="btn" href="/conquista?amigos=1">👥 Reta a 2 amigos</a>
      </section>
      <section class="card prose">
        <h2>¿No coincidís a la misma hora?</h2>
        <ul>
          <li><a href="/reto">Reto diario</a>: las mismas 10 preguntas para todo el mundo cada día. Jugad cada uno cuando pueda y comparad la nota.</li>
          <li><a href="/blitz">Blitz</a>: 60 segundos. Al terminar, «Retar a un amigo» le manda tu marca para que intente superarla.</li>
        </ul>
      </section>
      <section class="card prose">
        <h2>Preguntas frecuentes</h2>
        ${faq}
      </section>
    </main>`;
  return layout({
    title: 'Trivial online con amigos, gratis y sin registro · Yo Soy Listo',
    description: 'Juega al trivial online con amigos, cada uno desde su móvil: duelo 1 contra 1, Conquista de España para 3 o sala privada con código para hasta 8. Gratis.',
    canonical: `${base}${FRIENDS_PATH}`,
    body,
    jsonld: [
      crumbs(base, [['Inicio', '/'], ['Trivial online con amigos', FRIENDS_PATH]]),
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FRIENDS_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  });
}

const exists = (slug) => !!CATS[slug] || activeThemes().includes(slug);
const SEO_PATHS = ['/preguntas', FRIENDS_PATH, ...TEST_PATHS, ...ORDER.map((c) => `/preguntas/${c}`), ...activeThemes().map((t) => `/preguntas/${t}`)];

module.exports = { indexPage, categoryPage, testPage, friendsPage, FRIENDS_PATH, TEST_CATS, exists, themeQuestions, CATS, THEMES, ORDER, SEO_PATHS, layout, esc, shuffledOptions, crumbs, cta, catLinks };
