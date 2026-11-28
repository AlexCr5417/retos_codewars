/*
link code wars: https://www.codewars.com/kata/51f2d1cafc9c0f745c00037d/train/javascript
Completa la solución de manera que devuelva verdadero si el primer 
argumento (cadena) pasado termina con el segundo argumento (que también es una cadena).

Ejemplos:

Inputs: "abc", "bc"
Output: true

Inputs: "abc", "d"
Output: false
*/

function solution(str = "", ending = "") {
  if (ending === "") return true;
  return str.slice(ending.length * -1) === ending;
}
