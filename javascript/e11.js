/* 
Implementa una función que reciba dos direcciones IPv4 y 
devuelva el número de direcciones que hay entre ellas 
(incluida la primera, pero excluyendo la última).

Todas las entradas serán direcciones IPv4 válidas en 
formato de cadena de caracteres. La última dirección 
siempre será mayor que la primera.

Ejemplos
* With input "10.0.0.0", "10.0.0.50"  => return   50 
* With input "10.0.0.0", "10.0.1.0"   => return  256 
* With input "20.0.0.10", "20.0.1.0"  => return  246
*/
1 * 255 * 255 * 255;
function ipsBetween(start = "", end) {
  const pv1 = start.split(".").reduce((acumulador, num, index) => {
    return acumulador + (num * 255 * (4 - (index + 1)));
  }, 0);
  const pv2 = end.split(".").reduce((acumulador, num, index) => {
    return acumulador + (num * 255 * (4 - (index + 1)));
  }, 0);

  return pv2 - pv1;
}
console.log(ipsBetween("10.0.0.0", "10.0.0.50"))
console.log(new Date().toLocaleString({ hour12: false }));
/* 
inicio: 11/8/2026, 5:01:29 PM
pausado: 11/8/2026, 5:33:08 PM
*/  
