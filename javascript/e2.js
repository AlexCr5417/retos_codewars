/*
link: https://www.codewars.com/kata/554ca54ffa7d91b236000023/train/javascript
¡Ya basta!
Alice y Bob estaban de vacaciones. Ambos tomaron muchas fotos de los 
lu
gares que visitaron y ahora quieren mostrarle a Charlie toda su colección.
Sin embargo, a Charlie no le gustan estas sesiones, ya que el motivo suele repetirse. 
No le agrada ver la Torre Eiffel 40 veces.
Les dice que solo participará en la sesión si muestran el mismo motivo la 
mayoría de Nlas veces. Por suerte, Alice y Bob pueden codificar el motivo como un número. 
¿Puedes ayudarlos a eliminar los números para que su lista contenga cada número solo 
hasta un número determinado Nde veces, sin cambiar el orden?

Tarea
Dada una lista y un número, crea una nueva lista que contenga cada
 número de listcomo máximo Nveces, sin reordenar.
Por ejemplo, si el número de entrada es 2y la lista de entrada es 
[1,2,3,1,2,1,2,3], tomas [1,2,3,1,2], descartas el siguiente [1,2]ya que esto 
llevaría a que 1y 2estuvieran en el resultado 3veces, y luego tomas 3, lo que lleva a [1,2,3,1,2,3].
Con la lista [20,37,20,21]y el número 1, el resultado sería [20,37,21].
*/

function deleteNth(arr, n) {
  if (n <= 0) return [];
  const res = [];
  const ocurrences = new Map();

  for (const e of arr) {
    let count = ocurrences.get(e) || 0;

    if (count < n) {
      res.push(e);
      ocurrences.set(e, count + 1);
    }
  }

  return res;
}
