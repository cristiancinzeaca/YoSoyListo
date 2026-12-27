// PostgreSQL de verdad para probar las funciones de db/schema.sql (lo demás usa la base simulada de fakeDb).
// Hace falta el paquete @electric-sql/pglite, que no es dependencia del proyecto:
//   npm i --no-save @electric-sql/pglite
// Sin él, las pruebas de SQL se saltan.
const fs = require('fs');
const path = require('path');

function pglite() {
  try {
    return { PGlite: require('@electric-sql/pglite').PGlite, pgcrypto: require('@electric-sql/pglite/contrib/pgcrypto').pgcrypto };
  } catch {
    return null;
  }
}

// Parte un archivo SQL en sentencias, respetando comillas, $$…$$ y comentarios de línea.
function splitSql(text) {
  const out = [];
  let cur = '';
  let i = 0;
  let dollar = null;
  while (i < text.length) {
    const ch = text[i];
    if (dollar) {
      if (text.startsWith(dollar, i)) {
        cur += dollar;
        i += dollar.length;
        dollar = null;
      } else {
        cur += ch;
        i++;
      }
    } else if (ch === '-' && text[i + 1] === '-') {
      const nl = text.indexOf('\n', i);
      const end = nl === -1 ? text.length : nl;
      cur += text.slice(i, end);
      i = end;
    } else if (ch === "'") {
      let j = i + 1;
      while (j < text.length && !(text[j] === "'" && text[j + 1] !== "'")) j += text[j] === "'" ? 2 : 1;
      cur += text.slice(i, j + 1);
      i = j + 1;
    } else if (ch === '$' && /^\$[A-Za-z_]*\$/.test(text.slice(i, i + 40))) {
      dollar = /^\$[A-Za-z_]*\$/.exec(text.slice(i, i + 40))[0];
      cur += dollar;
      i += dollar.length;
    } else if (ch === ';') {
      out.push(cur);
      cur = '';
      i++;
    } else {
      cur += ch;
      i++;
    }
  }
  out.push(cur);
  return out.map((s) => s.trim()).filter((s) => s.replace(/--[^\n]*/g, '').trim());
}

// Base vacía con el esquema completo. En una base nueva, alguna tabla se nombra antes de existir
// (en producción ya existen), así que se repite la pasada hasta que no quede ningún error.
async function abrirBase() {
  const lib = pglite();
  if (!lib) return null;
  const db = new lib.PGlite({ extensions: { pgcrypto: lib.pgcrypto } });
  const sentencias = splitSql(fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8'));
  let errores = [];
  for (let pasada = 0; pasada < 3; pasada++) {
    errores = [];
    for (const s of sentencias) {
      try {
        await db.exec(s);
      } catch (err) {
        errores.push(`${err.message} ← ${s.replace(/\s+/g, ' ').slice(0, 80)}`);
      }
    }
    if (!errores.length) return db;
  }
  await db.close();
  throw new Error(`schema.sql no se puede ejecutar:\n${errores.join('\n')}`);
}

module.exports = { abrirBase, disponible: () => !!pglite(), splitSql };
