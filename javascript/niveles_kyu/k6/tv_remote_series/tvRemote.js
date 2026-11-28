//link: https://www.codewars.com/kata/5a5032f4fd56cb958e00007a
/* 
inicio: 2026-11-27 08:49:40
fin: 2026-11-27 09:19:40
duracion: 00:30:00
*/

const map = {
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
};
("hello");
function tv_remote(word) {
  let res = 0;
  let p_inicial = [0, 0];

  for (const char of word) {
    if (map[char] === undefined)
      throw new Error(`La letra ${char} no es un símbolo valido.`);
    const [x_1, y_1] = p_inicial;
    const [x_2, y_2] = map[char];
    res += Math.abs(x_2 - x_1) + Math.abs(y_2 - y_1) + 1;
    p_inicial = [x_2, y_2];
  }
  return res;
}
console.log(tv_remote("codewars"));
