/*
link: https://www.codewars.com/kata/51ba717bb08c1cd60f00002f/train/javascript
Un formato para expresar una lista ordenada de enteros es usar una 
lista separada por comas de o

números enteros individuales
o un rango de enteros denotado por el entero inicial separado del entero 
final del rango por un guion, '-'. El rango incluye todos los enteros del 
intervalo, incluyendo ambos extremos. No se considera un rango a menos 
que abarque al menos 3 números. Por ejemplo, "12,13,15-17".
Completa la solución de manera que tome una lista de números enteros 
en orden ascendente y devuelva una cadena formateada correctamente en 
formato de rango.

Ejemplo:

solution([-10, -9, -8, -6, -3, -2, -1, 0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 14, 15, 17, 18, 19, 20]);
// returns "-10--8,-6,-3-1,3-5,7-11,14,15,17-20"
*/

function solution(list = []) {
  let res = "";
  let sublist = [];

  for (const n of list) {
    if (sublist.length === 0) {
      sublist.push(n);
      continue;
    }
    if (sublist.at(-1) + 1 === n) {
      sublist.push(n);
    } else {
      x();
      sublist = [n];
    }
  }
  x();
  function x() {
    if (sublist.length > 2) {
      res += `${sublist[0]}-${sublist.at(-1)},`;
    } else {
      res += `${sublist.join(",")},`;
    }
  }
  return res.slice(0, -1);
}
console.log(
  solution([
    -10, -9, -8, -6, -3, -2, -1, 0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 14, 15, 17, 18,
    19, 20,
  ]),
);

console.log(new Date().toLocaleString({ hour12: false }));
/*
inicio: 10/15/2026, 11:09:04 AM
fin: 10/15/2026, 12:04:21 PM
duración: 00:55:17
*/

/*
Analisis de la ia (Gemini)
1. Falta de Declaratividad (Es muy imperativa)
Tu solución (Opción 1): Le dice a la computadora el cómo paso a paso: 
"crea esta variable, entra al ciclo, si pasa esto haz esto, salta, 
modifica esta cadena acumulada con un +=".

El enfoque ideal: Las soluciones modernas prefieren ser declarativas 
(como el reduce y map de la Opción 2), donde describes el qué quieres
 lograr transformando los datos en etapas claras.

2. Alto Acoplamiento (Efectos secundarios)
Tu solución (Opción 1): La función interna x() no es independiente; vive
 "atada" a las variables de su entorno exterior (res y sublist).
  Modifica el estado global de la función principal por debajo de la mesa.

El problema: Esto hace que el código sea más difícil de leer, depurar 
o reutilizar. Si quisieras sacar la lógica de formateo a otra función, 
tendrías que pasarle demasiados parámetros.

3. Flujo Roto o Incompleto
Tu solución (Opción 1): El ciclo for no puede cerrar por sí solo. 
Tienes que invocar a x() dentro del ciclo y obligatoriamente otra 
vez afuera del ciclo para procesar el último rango que se quedó 
"atrapado" en la sublista.

El problema: Esa dualidad rompe la linealidad del flujo y es una 
fuente común de errores (bugs) si en el futuro modificas la lógica del ciclo.

Al final del día, llegar al resultado matemático/lógico con la Opción 
1 demuestra que dominas la lógica del problema. El siguiente paso natural
 (que ya estás dando al comparar ambos códigos) es pulir la arquitectura
  para que el código sea limpio, predecible y fácil de mantener.
   ¡Vas por excelente camino!*/

/*
nota: 
1. Ocupo aprender a usar más los metodos como reduce
2. Ver el código como etapas o procesos y no solo como instrucciones
para la computadora, en lo referente a los datos.
3. Volver mi código más expresable y no que se necesite
leer y buscar cada linea de código para comprenderlo, 
por eso si empiezo a construirlo como si fueran fases sería más comodo 
leerlo en el futuro */
