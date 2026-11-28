//link: https://www.codewars.com/kata/582887f7d04efdaae3000090

/* 
inicio: 2026-11-22 04:05:48
fin: 2026-11-22 04:46:12
duracion: 00:40:24
*/

function findSenior(list) {
  return list.reduce((seniors = [], dev) => {
    if (seniors.length === 0 || dev.age > seniors[0].age) return [dev];
    if (dev.age === seniors[0].age) {
      seniors.push(dev);
      return seniors;
    }
    return seniors;
  }, []);
}

var list1 = [
  {
    firstName: "Gabriel",
    lastName: "X.",
    country: "Monaco",
    continent: "Europe",
    age: 49,
    language: "PHP",
  },
  {
    firstName: "Odval",
    lastName: "F.",
    country: "Mongolia",
    continent: "Asia",
    age: 38,
    language: "Python",
  },
  {
    firstName: "Emilija",
    lastName: "S.",
    country: "Lithuania",
    continent: "Europe",
    age: 19,
    language: "Python",
  },
  {
    firstName: "Sou",
    lastName: "B.",
    country: "Japan",
    continent: "Asia",
    age: 49,
    language: "PHP",
  },
];
console.log(findSenior(list1));

/* 
comentarios:
-Se me complico la síntaxis de reduce, por que en los casos en los que la edad del 
senior más grande fuera igual a la del dev o mayor devolvia un valor, pero en el caso de 
la edad fuera menor no devolvia nada lo cual hacía que se perdierá el la referencia hacia
la lista de seniors y en la siguiente iteración aparecia vacia y añadia la siguiente que era incorrecta.
-Lo resolví observando su comportamiento y note que me hacía falta devolver un valor siempre,
es algo que ahora entiendo y espero que nunca se me olvide.
-al momento de añadir un nuevo dev a la lista de seniors estaba usando la instrucción 
return seniors.concat(dev) lo cual hacía que pasará una copía en cada ocasión que un senior tenía
la misma edad que la edad maxima, y producía un O(n²).
Lo arreglé solo pusheando antes y retornando seniors despues.
*/
