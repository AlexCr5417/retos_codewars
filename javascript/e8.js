/*
Esta vez queremos escribir cálculos usando funciones y obtener los resultados.
 Veamos algunos ejemplos:

seven(times(five()));   //  must return 35
four(plus(nine()));     //  must return 13
eight(minus(three()));  //  must return 5
six(dividedBy(two()));  //  must return 3
Requisitos:

Debe existir una función para cada número desde 0 ("cero") hasta 9 ("nueve").
Debe existir una función para cada una de las siguientes operaciones matemáticas: 
suma, resta, multiplicación, división.
Cada cálculo consta de exactamente una operación y dos números.
La función más externa representa el operando izquierdo, la función más interna 
representa el operando derecho.
La división debe ser una división entera . Por ejemplo, esto debería devolver 2, 
no 2.666666...:
eight(dividedBy(three()));
*/

function zero(callback) {
  if (callback === undefined) return 0;
  return callback(0);   
}
function one(callback) {
  if (callback === undefined) return 1;
  return callback(1);
}
function two(callback) {
  if (callback === undefined) return 2;
  return callback(2);
}
function three(callback) {
  if (callback === undefined) return 3;
  return callback(3);
}
function four(callback) {
  if (callback === undefined) return 4;
  return callback(4);
}
function five(callback) {
  if (callback === undefined) return 5;
  return callback(5);
}
function six(callback) {
  if (callback === undefined) return 6;
  return callback(6);
}
function seven(callback) {
  if (callback === undefined) return 7;
  return callback(7);
}
function eight(callback) {
  if (callback === undefined) return 8;
  return callback(8);
}
function nine(callback) {
  if (callback === undefined) return 9;
  return callback(9);
}

function plus(num) {
  return function (num2) {
    return num + num2;
  };
}
function minus(num) {
  return function (num2) {
    return num2 - num;
  };
}
function times(num) {
  return function (num2) {
    return num * num2;
  };
}
function dividedBy(num) {
  return function (num2) {
    return Math.floor(num2 / num);
  };
}

/*
inicio: 10/13/2026, 2:07:00 PM,
fin: 10/13/2026, 2:32:13 PM
duracion: 00:25:13
*/

/*
notas:
1. el tema se baso en lo que es la programación funcional, como el problema pedía una sintaxis 
tal que no me permitio usar arro functions.
2. no entendí del todo como es que funciona las llamadas entre cada una de las funciones, 
quizás deba de verlo con el event loop para entender bien como es que se pasan los valores
y  como es que retorna ciertas respuestas.
Basicamente se que funciona pero no por que.
*/

 console.log(seven(times(five())));
// console.log(four(plus(nine())));
// console.log(eight(minus(three())));
// console.log(six(dividedBy(two())));
