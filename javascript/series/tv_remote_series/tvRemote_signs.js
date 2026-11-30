//link: https://www.codewars.com/kata/5b3077019212cbf803000057
// [2026-11-30 10:01:51, 2026-11-30 13:10:45], [2026-11-30 14:19:14, 2026-11-30 16:02:35]
//duracion:04:52:15
function createKeyboard(template) {
  return template.reduce((keyboard, row, i) => {
    row.forEach((key, j) => {
      if (key === "" || key === " ") return;
      keyboard[key] = [i, j];
    });
    return keyboard;
  }, {});
}
function countSteps(current, target, ROWS, COLUMNS) {
  const di_a = Math.abs(current[0] - target[0]);
  const dj_a = Math.abs(current[1] - target[1]);

  return Math.min(di_a, ROWS - di_a) + Math.min(dj_a, COLUMNS - dj_a);
}

const mod_1 = [
  ["a", "b", "c", "d", "e", "1", "2", "3"],
  ["f", "g", "h", "i", "j", "4", "5", "6"],
  ["k", "l", "m", "n", "o", "7", "8", "9"],
  ["p", "q", "r", "s", "t", ".", "@", "0"],
  ["u", "v", "w", "x", "y", "z", "_", "/"],
  ["aA#", "SP"],
];
const mod_3 = [
  ["^", "~", "?", "!", "'", '"', "(", ")"],
  ["-", ":", ";", "+", "&", "%", "*", "="],
  ["<", ">", "€", "£", "$", "¥", "¤", "\\"],
  ["[", "]", "{", "}", ",", ".", "@", "§"],
  ["#", "¿", "¡", "", "", "", "_", "/"],
  ["aA#", "SP"],
];

function tvRemote(word) {
  const mode_1 = createKeyboard(mod_1);
  const mode_3 = createKeyboard(mod_3);
  let steps = 0;
  //estado del keyboard
  const ROWS = 6;
  const COLUMNS = 8;
  let keyboard = mode_1;
  let mode = 1;
  let currentKey = [0, 0];
  let i = 0;
  for (let char of word) {
    const isSymbol =
      mode_3[char] !== undefined && ![".", "@", "_", "/"].includes(char)
        ? true
        : false;
    const isMayus = /^[A-Z]$/.test(char);
    char = char === " " ? "SP" : isMayus ? char.toLowerCase() : char;

    //lógica de tecla alt
    if (
      (mode !== 3 && isSymbol) ||
      (mode !== 2 && isMayus) ||
      (mode !== 1 && !isMayus && /^[a-z]$/.test(char)) ||
      (mode === 3 && /^[0-9]$/.test(char))
    ) {
      const target_mode = isSymbol ? 3 : isMayus ? 2 : !isMayus ? 1 : 1;
      steps +=
        countSteps(currentKey, keyboard["aA#"], ROWS, COLUMNS) +
        ((target_mode < mode ? 3 : 0) + (target_mode - mode));

      currentKey = keyboard["aA#"];
      mode = target_mode;
      keyboard = mode === 1 ? mode_1 : mode === 3 ? mode_3 : mode_1;
    }

    //lógica de la tecla objetivo
    steps += countSteps(currentKey, keyboard[char], ROWS, COLUMNS) + 1;
    currentKey = keyboard[char];
    i++;
  }
  return steps;
}

console.log(tvRemote("oDL6/_H6 E'z"));


/*
comentarios:
-Creo que por mucho este fue uno de los retos que más tiempo me tomo poder resolver. La razón
es que había mucha lógica detrás de la solución por lo tanto existieron casos de error
muy pequeños y finos para resolver, eso fue lo que me quito bastante tiempo. 
La idea en general de como resolverlo no me tomo demasiado, quiźas los primeros 30 mins.

-Para poder resolver esos detalles finos de los que hablo tuve que crear pruebas o test manuales
para ver el comportamiento de mi solución eh ir viendo donde no cuadraba la solucíon, 
uno de los errores finos fue;
    -Para poder escribir un número siempre debía estar en el modo 1, después de ver paso a 
    paso esto me di cuenta que es incorrecto pues también en el modo 2 se pueden escribir
    y esto agregaba pasos extra a la solución.

-Otra de las cosas que me tomo tiempo es entender como ver la distancia entre dos nodos
(actual y objetivo) en una estructura tipo lista enlazada simple con una union entre el último
y el primer nodo. Me di cuenta que si el nodo objetivo estaba delante del nodo actual es sencillo
calcular la distancia solo es c - t pero si t < c entonces la estrategía es restar esos nodos de los
nodos totales es decir un calculo por inducción.

-En este problema agrege un sistema de plantillas y un generador de keyboard que convierte estas palntillas
de matrizes a objetos donde cada caracter tiene una coordenada como valor, me parecio
una manera más flexible que yo ingresar a mano cada coordenada.

-Para el calculo de los pasos unicamente veo tanto en el eje de las columnas como en el de
las filas cual es la distancia más corta entre la opcion izq y der y la tomo como valor para
sumar a la cantidad de pasos. De eso se encarga la función de countSteps().

-La parte más dificil sin duda fue coordinar el comportamiento de la tecla shift que es la encargada
de cambiar de keyboards (normal, mayus, símbolos), ahi fue donde me gaste bastante tiempo 
por que no entendía del todo como debía ser su funcionamiento, eh incluso creo que la solución a la que 
llegue respecto al manejo de shift no es la más optima. 

-También se me complico por que habían subconjuntos de teclas que;
    1. Aparecen en los 3 teclados como [".","@","_","/"]
    2. Aparecen solo en el teclado 1 y 2 [0-9]
    3. Aparecel solo en el teclado 2 [A-Z]
    4. Aparecen solo en el teclado 1 [a-z]
entonces las reglas para poder determinar cuando cambiar de keyboard y cuando no 
se vuelven más complejas, por que tienes que considerar si la letra a la que estas a punto 
de existir existe como un subconjunto del keyboard actual, de ser el caso no hay necesidad 
de cambiar a otro keyboard.
*/

/* 
retroalimentación:
-Me llevo la idea de los conjuntos y subconjuntos, de haber pensado así desde un inicio
la solución no me hubiera llevado demasiado tiempo.
-Me llevo la idea de lo importante que son los test. Quizás no hize pruebas de testing 
con la tecnologias adecuadas pero el método que utilize me ayudo a ver cual era ese fallo
lógico sutil en el cual esta atorado.
-Me llevo la idea de la modularización, por que poder repartir y definir que parte
del código hace que ayuda mucho para entender en que areás lógicas debes mejorar
tu solución.
*/