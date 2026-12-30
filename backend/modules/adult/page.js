const fs = require('fs');
const path = require('path');

// /pareja es la Conquista para dos con preguntas +18. Usa la misma página que /conquista, pero el texto de sus
// pantallas (aviso de edad, menú y espera) solo se sirve aquí. En conquista.html esas cuatro pantallas van
// vacías, para que la página general del juego, que es la que leen los buscadores, no lleve contenido para
// adultos. Las pantallas tienen que existir en las dos (el juego las recorre todas al cambiar de pantalla).
const SCREENS = fs.readFileSync(path.join(__dirname, 'pareja-screens.html'), 'utf8').trim();
const SLOT = /<!--variante:inicio-->[\s\S]*?<!--variante:fin-->/;

let page = null;
function parejaPage(publicDir) {
  if (page === null) {
    const general = fs.readFileSync(path.join(publicDir, 'conquista.html'), 'utf8');
    if (!SLOT.test(general)) throw new Error('conquista.html: faltan las marcas de las pantallas de /pareja');
    page = general
      .replace(SLOT, () => SCREENS)
      // /pareja no es /conquista: fuera la dirección canónica y la de compartir de la página general.
      .replace(/^[ \t]*<link rel="canonical"[^>]*>\r?\n/m, '')
      .replace(/^[ \t]*<meta property="og:url"[^>]*>\r?\n/m, '');
  }
  return page;
}

module.exports = { parejaPage };
