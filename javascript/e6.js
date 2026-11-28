/*
link: https://www.codewars.com/kata/5277c8a221e209d3f6000b56/train/javascript
Escribe una función que reciba una cadena de llaves y determine si el
orden de las llaves es válido. Debe devolver trueverdadero o falso si 
la cadena es válida false.

Este Kata es similar al Kata de Paréntesis Válidos , pero introduce nuevos 
caracteres: corchetes []y llaves {}. ¡Gracias @arnedagpor la idea!

Todas las cadenas de entrada no estarán vacías y solo constarán de paréntesis, 
corchetes y llaves: ()[]{}.

¿Qué se considera válido?
Una secuencia de llaves se considera válida si todas las llaves coinciden con la llave correcta.

Ejemplos
"(){}[]"   =>  True
"([{}])"   =>  True
"(}"       =>  False
"[(])"     =>  False
"[({})](]" =>  False
*/

function validBraces(braces) {
  const z = { "(": ")", "{": "}", "[": "]" };

  let str = braces;
  let size = str.length;
  let pointer = 0;

  while (size > 0 && pointer !== size - 1) {
    const cHead = str[pointer];
    const cNext = str[pointer + 1];

    if (z[cHead] !== cNext) {
      pointer++;
      continue;
    }

    str = str.slice(0, pointer) + str.slice(pointer + 2);
    size = size - 2;
    pointer--;
  }

  return size > 0 ? false : true;
}

/*
inicio: 10/10/2026, 2:42:30 AM
fin: 10/10/2026, 4:08:49 AM
duaracion: 01:26:19
*/

/*
pensamientos:
1.
Algo que noto es que cuando los caracteres son correctos se cumple una simetria
como si hubiera un espejo. Es decir la mitad de la izquierda es igual que la mitad de la
derecha, pero volteado. (este pensamiento era incompleto y no fue como lo solucione)
2.
Despues de analizar bien el problema entendí que debía generar unas reglas y moverme por
la estructura como si tuviera un puntero.
3.
La regla clave fue:
    Si el siguiente caratcer es complemento de el caracter actual,
    los elimino a los dos.
    Si no son complemento continuo.
    Así si todos tuvieron complemento el array queda vacio. 
4.
Aunque la solución la hize creando un nuevo string en cada vuelta del 
bucle creo que esto estaría mejor resuleto con un linked list.
*/
