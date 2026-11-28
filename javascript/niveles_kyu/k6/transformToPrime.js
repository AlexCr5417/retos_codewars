//link: https://www.codewars.com/kata/5a946d9fba1bb5135100007c/train

function minimumNumber(numbers) {
  const sum = numbers.reduce((pv, cv) => (pv += cv), 0);
  let contador = 0;
  while (!isPrime(sum + contador)) {
    contador++;
  }
  return contador;
}
function isPrime(number) {
  for (let i = 2; i <= Math.floor(Math.sqrt(number)); i++) {
    if (number % i === 0) return false;
  }
  return true;
}
const arr = [1, 2, 3, 4, 5, 6, 10, 9];
console.log(minimumNumber(arr));

/* 
incio: 2026-11-21 00:09:57
fin: 2026-11-21 01:13:50
duracion: 01:03:53
*/

/* 
comentarios:
-El algoritmo a seguir era muy sencillo, la secuencia es;
sumar el array -> y luego ir sumando hasta encontrar el primer número primo 
-> devovler la cantidad de sumas que se hicieron

-Lo complicado estuvo en poder buscar el número primo de cada iteración.
Para este caso use mi conocimiento sobre la criba de erastostenes y entonces
cree la función auxiliar isPrime(number) que usando esta idea optimiza la
comprobación pasando de ser O(n*x) ah ser O(raiz|N * x).
siendo x el contador.
*/
