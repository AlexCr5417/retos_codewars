/*
link: https://www.codewars.com/kata/5262119038c0985a5b00029f/train/javascript
Define una función que tome un argumento entero y devuelva un valor
lógico truedependiendo falsede si el entero es primo.

Según Wikipedia, un número primo (o primo ) es un número natural 
mayor que 1que no tiene divisores positivos aparte de 1y él mismo.

Requisitos
Puede asumir que se le proporcionará una entrada de número entero.
No puedes asumir que el número entero será solo positivo. También 
se te pueden dar números negativos ( o 0).
NOTA sobre el rendimiento : No se requieren optimizaciones sofisticadas, 
pero incluso las soluciones más triviales podrían agotar el tiempo de espera. 
Los números llegan hasta 2^31 (o similar, dependiendo del lenguaje). 
Iterar hasta n, o n/2, será demasiado lento.

Ejemplo
is_prime(1)  /* false 
is_prime(2)  /* true  
is_prime(-1) /* false 

*/

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if ((num / i) % 1 === 0) return false;
  }
  return true;
}

console.log(isPrime(10000019));
