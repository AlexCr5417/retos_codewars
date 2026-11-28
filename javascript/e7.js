/*
link: https://www.codewars.com/kata/51b62bf6a9c58071c600001b/train/javascript
Crea una función que tome como parámetro un número entero positivo entre 1y 
(ambos incluidos) y que devuelva una cadena que contenga la representación 
en números romanos de ese número entero.3999

Los números romanos modernos se escriben representando cada dígito por separado, 
comenzando por el dígito de la izquierda y omitiendo cualquier dígito con valor cero.
 No puede haber más de tres símbolos idénticos seguidos.

En números romanos:

1990se renderiza: 1000= M+ 900= CM+ 90= XC; lo que resulta en MCMXC.
2008se escribe como 2000= MM, 8= VIII; o MMVIII.
1666utiliza cada símbolo romano en orden descendente: MDCLXVI.
Ejemplo:

   1 -->       "I"
1000 -->       "M"
1666 --> "MDCLXVI"
Ayuda:

Symbol    Value
I          1
V          5
X          10
L          50
C          100
D          500
M          1,000
*/

const numsRomans = {
  1: "I",
  5: "V",
  10: "X",
  50: "L",
  100: "C",
  500: "D",
  1000: "M",
};

function solution(number) {
  let res = "";
  let digitos = Math.floor(Math.log10(number)) + 1;
  let numTemp = number;

  for (let i = digitos; i > 0; i--) {
    let Value = 10 ** (i - 1);
    let simbolo = numsRomans[Value];
    let multiplo = Math.floor(numTemp / Value);

    switch (true) {
      case multiplo <= 3:
        for (let j = 0; j < multiplo; j++) {
          res += simbolo;
        }
        break;
      case multiplo === 4:
        res += `${simbolo}${numsRomans[Value * 5]}`;
        break;
      case multiplo === 5:
        res += numsRomans[Value * 5];
        break;
      case multiplo > 5 && multiplo < 9:
        res += numsRomans[Value * 5];
        for (let j = 0; j < multiplo - 5; j++) {
          res += simbolo;
        }
        break;
      case multiplo === 9:
        res += `${simbolo}${numsRomans[Value * 10]}`;
        break;
      default:
        break;
    }

    numTemp -= Value * multiplo;
  }

  return res;
}
console.log(solution(1125));

/*
inicio: 10/12/2026, 9:16:23 AM
fin: 10/12/2026, 11:00:56 AM
Duración: 1:52:10
*/

/*
Notas: el algoritmo que dice resuelve correctamente el caso, pero hay una forma de 
implementarlo que es mucho mejor. Mediante el algoritmo voráz o mejor dicho Greedy Algorithm.
entonces como nota mental hay que aprender más sobre este algoritmo, sobre como funciona cuando usarlo etc
*/
