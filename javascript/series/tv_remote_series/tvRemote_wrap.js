//link: https://www.codewars.com/kata/5b2c2c95b6989da552000120
/* 
inicio: 2026-11-29 09:38:02
fin: 2026-11-29 10:40:47
duración: 01:02:45
*/

const keyboard = {
  a: [0, 0],
  b: [0, 1],
  c: [0, 2],
  d: [0, 3],
  e: [0, 4],
  1: [0, 5],
  2: [0, 6],
  3: [0, 7],
  f: [1, 0],
  g: [1, 1],
  h: [1, 2],
  i: [1, 3],
  j: [1, 4],
  4: [1, 5],
  5: [1, 6],
  6: [1, 7],
  k: [2, 0],
  l: [2, 1],
  m: [2, 2],
  n: [2, 3],
  o: [2, 4],
  7: [2, 5],
  8: [2, 6],
  9: [2, 7],
  p: [3, 0],
  q: [3, 1],
  r: [3, 2],
  s: [3, 3],
  t: [3, 4],
  ".": [3, 5],
  "@": [3, 6],
  0: [3, 7],
  u: [4, 0],
  v: [4, 1],
  w: [4, 2],
  x: [4, 3],
  y: [4, 4],
  z: [4, 5],
  _: [4, 6],
  "/": [4, 7],
  aA: [5, 0],
  SP: [5, 1],
};

function tvRemote(word) {
  let steps = 0;
  //estado del keyboard
  const i = 6;
  const j = 8;
  let mayus = false;
  let currentKey = [0, 0];

  for (let char of word) {
    const isMayus = /^[A-Z]$/.test(char);
    char = char === " " ? "SP" : isMayus ? char.toLowerCase() : char;

    //si el caracter no existe en nuestro keyboard devolvemos el error.
    if (keyboard[char] === undefined)
      throw new Error(`La letra ${char} no es un símbolo valido.`);

    //si el teclado esta en minus y necesito escribir una letra mayuscula-> tecleo shift para activar mayus
    //si el teclado esta en mayus y necesito escribir una letra mayuscula-> tecleo shift para desactivar mayus
    if (
      (!mayus && isMayus) ||
      (mayus && !isMayus && char >= "a" && char <= "z")
    ) {
      mayus = isMayus;
      steps += countSteps(currentKey, keyboard["aA"], i, j);
      currentKey = keyboard["aA"];
    }

    steps += countSteps(currentKey, keyboard[char], i, j);
    currentKey = keyboard[char];
  }
  return steps;
}
function countSteps(current, target, i, j) {
  const di_a = Math.abs(current[0] - target[0]);
  const dj_a = Math.abs(current[1] - target[1]);

  return (
    Math.min(di_a, Math.abs(di_a - i)) + Math.min(dj_a, Math.abs(dj_a - j)) + 1
  );
}

console.log(tvRemote("Code Wars"));

/* 
comentarios:
-¿Cual fue la idea que use para resolverlo?
Entendí que cuando se agrega el wrap(el salto de borde a borde) tanto para el eje 
de las filas(i) como paara el de las columnas(j), e
stas dividiendo el camino en dos opciones;
 -opcion a: no tomar el atajo del wrap
 -opcion b: tomar el atajo del wrap
entonces la pregunta es ¿Cuando hay que tomar el atajo y cuando no?
y la respues es "Cuando el atajo represente un menor recorrido".
Es así que yo calculo las dos distancias entre la opcion a o b, de los dos ejes filas y columnas.
Y me quedo con la que tenga que hacer menos pasos.

-Hay que notar también que la funcion countSteps() tiene la responsabilidad de determinar cuales
la cantidad de pasos más cortas para tomar (teniendo en cuenta lo mencionado en el punto anterior),
y que la funcion tvRemote() solo se encarga de tener en cuenta el estado de la keyboard y según 
la lógica del sistema sabe cuando presionar shift, espacio y es por esa razon que agregar la 
nueva lógica con el wrap fue más sencilla de implementar.

-Tambíen actualiza la manera en la que se sabe si una char es una letra mayuscula con regex.
*/
