//link: https://www.codewars.com/kata/5b277e94b6989dd1d9000009
/* inicio: "2026-11-28 12:45:27"
fin: "2026-11-28 14:10:06"
duracion: "01:24:39" */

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
  let actual = [0, 0];
  let mayus = false;

  for (let char of word) {
    const ascci = char.charCodeAt(0);
    const isMayus = ascci >= 65 && ascci <= 90;

    char =
      char === " "
        ? "SP"
        : isMayus
          ? String.fromCharCode((ascci % 65) + 97)
          : char;

    if (keyboard[char] === undefined)
      throw new Error(`La letra ${char} no es un símbolo valido.`);

    //si el teclado esta en minus y necesito escribir una letra mayuscula-> tecleo shift para activar mayus
    //si el teclado esta en mayus y necesito escribir una letra mayuscula-> tecleo shift para desactivar mayus
    if (
      (!mayus && isMayus) ||
      (mayus &&
        !isMayus &&
        char.charCodeAt(0) >= 97 &&
        char.charCodeAt(0) <= 122)
    ) {
      mayus = isMayus;
      steps += countStpes(actual, keyboard["aA"]);
      actual = keyboard["aA"];
    }

    steps += countStpes(actual, keyboard[char]);
    actual = keyboard[char];
  }
  return steps;
}
function countStpes(actual, target) {
  return Math.abs(actual[0] - target[0]) + Math.abs(actual[1] - target[1]) + 1;
}

const word1 = "Code Wars";
console.log(tvRemote(word1));

/* 
comentarios:
-Me costo un poco encontrar una manera de acortar el código para no ser tan repetitivo,
las manera fueron crear una funcion auxiliar countSteps(actual, target) para no repetir ese
proceso tantas veces, y además la acción de presionar el boton de shift para 
activar o desactivarlo con los casos lógicos inicialmente los construí en dos ifs separados
pero me di cuenta que el objetivo de ambos aunque en su lógica fueran contrarios era los mismo
por lo cual podía reducirlo en una sola accion con un operador or.
-también para resolverlo se me había ocurrido convertir el texto word en un texto con las 
combinaciones ocultas por ejempĺo;
Code Wars -> "aA"c"aA"ode"SP""aA"w"aA"ars
y después hacer el conteo de pasos.
Por que me decante por este otro proceso? Para no tener que hacer dos recorridos sobre
el texto, y por eso lo hago todo en un mismo bucle.
Pero asiendo el analisís posterior quizás esa era una idea más comoda y en la cual la maquina
tendría que resolver menos instrucciones (las de activar o desactivar shift).
-Para convertir una letra mayuscula a minuscula estoy usando el método de ver el código ascci y 
luego pasarlo a su variante en ascci de minus, pero lo que debo de comenzar a hacer es usar el 
método regex para ese tipo de conversion. (retroalimentacion: aprender a usar regex)
*/
