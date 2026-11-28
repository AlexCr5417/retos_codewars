/*
link: https://www.codewars.com/kata/57cebe1dc6fdc20c57000ac9/train/javascript

Sencillo: dada una cadena de palabras, 
devuelve la longitud de la palabra o palabras más cortas.

Una cadena de texto nunca estará vacía y no es necesario 
tener en cuenta los diferentes tipos de datos.
*/

function findShort(s) {
  let wShort;
  s.trim()
    .split(" ")
    .forEach((w) => {
      if (w.length < wShort || wShort === undefined) wShort = w.length;
    });
  return wShort;
}

function findShort2(s) {
  return s.trim()
    .split(" ")
    .reduce((c, w) => {
      return w.length < c || c === null ? w.length : c
    }, null);
}

//caso ejemplo
console.log(findShort2("tenemos45 darnos"));

