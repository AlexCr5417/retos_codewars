/* reto: https://www.codewars.com/kata/521c2db8ddc89b9b7a0000c1/train/javascript */
const movs = {
  der: (inicio, fin, array, contenedor) => {
    for (let i = inicio[1]; i < fin[1]; i++) {
      const valor = array[inicio[0]][i];
      contenedor.push(valor);
    }
  },
  izq: (inicio, fin, array, contenedor) => {
    for (let i = inicio[1]; i > fin[1]; i--) {
      const valor = array[inicio[0]][i];
      contenedor.push(valor);
    }
  },
  aba: (inicio, fin, array, contenedor) => {
    for (let i = inicio[0]; i < fin[0]; i++) {
      const valor = array[i][inicio[1]];
      contenedor.push(valor);
    }
  },
  arr: (inicio, fin, array, contenedor) => {
    for (let i = inicio[0]; i > fin[0]; i--) {
      const valor = array[i][inicio[1]];
      contenedor.push(valor);
    }
  },
};

function snail(array) {
  let res = [];
  let centro = [];
  let veces = 0;
  let x = array.length;
  if (x === 0) return [];

  let y = array[0].length;

  //es un cuadrado
  if (x === y) {
    veces = (x - (x % 2 == 0 ? 2 : 1)) / 2;

    if (x % 2 == 0) {
      const medio = (x - 2) / 2;
      centro.push(
        array[medio][medio],
        array[medio][medio + 1],
        array[medio + 1][medio + 1],
        array[medio + 1][medio],
      );
    } else {
      const medio = (x - 1) / 2;
      centro.push(array[medio][medio]);
    }
  }
  //es un rectangulo
  else {
    let menor = Math.min(x, y);
    const ladoMenorCentro = menor % 2 === 0 ? 2 : 1;
    const ejeMenor = x < y ? "x" : "y";
    const formaTriangulo = x < y ? "h" : "v";
    veces = (menor - ladoMenorCentro) / 2;
    const puntoMedioEjeMenor = (menor - ladoMenorCentro) / 2;

    if (ladoMenorCentro == 1) {
      //impar
      movs[formaTriangulo == "h" ? "der" : "aba"](
        [puntoMedioEjeMenor, puntoMedioEjeMenor],
        [
          formaTriangulo == "h" ? puntoMedioEjeMenor : x - veces,
          formaTriangulo == "h" ? y - veces : puntoMedioEjeMenor,
        ],
        array,
        centro,
      );
    } else {
      //par
      let e1 = [puntoMedioEjeMenor, puntoMedioEjeMenor];
      let e2 = [puntoMedioEjeMenor, y - veces - 1];
      let e3 = [
        formaTriangulo == "h" ? puntoMedioEjeMenor + 1 : x - veces - 1,
        y - veces - 1,
      ];
      let e4 = [
        formaTriangulo == "h" ? puntoMedioEjeMenor + 1 : x - veces - 1,
        puntoMedioEjeMenor,
      ];
      movs.der(e1, e2, array, centro);
      movs.aba(e2, e3, array, centro);
      movs.izq(e3, e4, array, centro);
      movs.arr(e4, e1, array, centro);
    }
  }

  for (let i = 0; i < veces; i++) {
    let e1 = [i, i];
    let e2 = [i, y - i - 1];
    let e3 = [x - i - 1, y - i - 1];
    let e4 = [x - i - 1, i];

    movs.der(e1, e2, array, res);
    movs.aba(e2, e3, array, res);
    movs.izq(e3, e4, array, res);
    movs.arr(e4, e1, array, res);
  }

  return res.concat(centro);
}

/* 
variaciones del reto para demostrar el domino del modelo mental funciona:

Si mañana te piden hacer un recorrido en espiral en sentido antihorario,
o empezando desde el centro hacia afuera, o con una matriz 3D (un cubo), 
no tendrías que empezar de cero. Podrías adaptar tu modelo mental. 
¡Eso es lo que busca un buen ingeniero de software!
*/

function otroSnail(array) {
  const res = [];
  const  = min(array.length, array[0].length);

  return res;
}
