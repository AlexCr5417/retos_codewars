/*
link: https://www.codewars.com/kata/55908aad6620c066bc00002a/train/javascript
Comprueba si una cadena tiene la misma cantidad de 'x' y 'o'.
El método debe devolver un valor booleano y no distinguir
entre mayúsculas y minúsculas. La cadena puede contener cualquier carácter.

Ejemplos de entrada/salida:

XO("ooxx") => true
XO("xooxx") => false
XO("ooxXm") => true
XO("zpzpzpp") => true // when no 'x' and 'o' is present should return true
XO("zzoo") => false
*/

function XO(str = "") {
  let courrences = { x: 0, o: 0 };
  for (const c of str.toLowerCase()) {
    if (courrences[c] != undefined) courrences[c]++;
  }
  return courrences.x === courrences.o;
}
