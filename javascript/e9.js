/*
link: https://www.codewars.com/kata/5266876b8f4bf2da9b000362/train/javascript
Seguramente ya conoces el sistema de "Me gusta" de Facebook
y otras páginas. La gente puede indicar que les gusta una 
publicación de blog, una foto u otro contenido. Queremos
crear el texto que se mostrará junto a dicho contenido.

Implementa la función que recibe un array con los nombres de 
las personas a las que les gusta un artículo. Debe devolver
el texto que se muestra en los ejemplos:

[]                                -->  "no one likes this"
["Peter"]                         -->  "Peter likes this"
["Jacob", "Alex"]                 -->  "Jacob and Alex like this"
["Max", "John", "Mark"]           -->  "Max, John and Mark like this"
["Alex", "Jacob", "Mark", "Max"]  -->  "Alex, Jacob and 2 others like this"
Nota: Para 4 o más nombres, el número "and 2 others"simplemente aumenta.
*/

function likes(names = []) {
  let users = "";
  switch (names.length) {
    case 0:
      users = "no one";
      break;
    case 1:
      users = `${names[0]}`;
      break;
    case 2:
      users = `${names[0]} and ${names[1]}`;
      break;
    case 3:
      users = `${names[0]}, ${names[1]} and ${names[2]}`;
    default:
      users = `${names[0]}, ${names[1]} and ${names.length - 2} others`;
      break;
  }

  return `${users} likes this`;
}
console.log(likes([]));
console.log(new Date().toLocaleString({ hour12: false }));
/*
inicio: 10/14/2026, 1:35:05 PM
fin: 
duracion: 
*/
