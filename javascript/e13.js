const carrito = [
  { producto: "Camisa", precio: 20, cantidad: 2 },
  { producto: "Pantalón", precio: 50, cantidad: 1 },
  { producto: "Zapatos", precio: 80, cantidad: 1 },
  { producto: "Calcetines", precio: 5, cantidad: 4 },
];

const costotTotalCompra = carrito.reduce((pv, cv) => {
  return pv + cv.cantidad * cv.precio;
}, 0);

//---------------------
const numerosRepetidos = [1, 2, 2, 3, 4, 4, 5, 1, 6];

const numerosNoRepetidos = numerosRepetidos.reduce((pv = [], cv) => {
  for (let i = 0; i < pv.length; i++) {
    if (pv[i] === cv) return pv;
  }
  pv.push(cv);
  return pv;
}, []);

//--------------------

const usuarios = [
  { id: 101, nombre: "Ana", rol: "Admin" },
  { id: 102, nombre: "Luis", rol: "Editor" },
  { id: 103, nombre: "Sofía", rol: "Usuario" },
];

const usuariosIndexados = usuarios.reduce((pv, cv) => {
  pv[cv.id] = cv;
  return pv;
}, {});

//------------------------
const anidado = [1, [2, [3, [4, 5]], 6], 7];

const aplanadoTotal = anidado.reduce((acc, val) => {
  function recur(arr) {
    let res = [];
    for (let i = 0; i < arr.length; i++) {
      const value = arr[i];

      if (Array.isArray(value)) {
        res = res.concat(recur(value));
        continue;
      }

      res.push(value);
    }
    return res;
  }
  if (typeof val !== "object") {
    acc.push(val);
    return acc;
  } else {
    return acc.concat(recur(val));
  }
}, []);

//--------
function cuentaAtras(num) {
  console.log(num);
  if (num <= 1) return;
  cuentaAtras(num - 1);
}

function cuentaPrograsiva(num) {
  if (num < 1) return;
  cuentaPrograsiva(num - 1);
  console.log(num);
}

//---------
const productos = [
  { nombre: "Laptop", categoria: "tech", precio: 1200 },
  { nombre: "Mouse", categoria: "tech", precio: 25 },
  { nombre: "Silla", categoria: "muebles", precio: 300 },
  { nombre: "Teclado", categoria: "tech", precio: 80 },
  { nombre: "Escritorio", categoria: "muebles", precio: 450 },
  { nombre: "Lámpara", categoria: "iluminacion", precio: 60 },
];
const porCategoria = productos.reduce(
  (acc, producto) => {
    if (producto.categoria === undefined || producto.categoria === "") {
      acc["sin-categoria"].push(producto);
      return acc;
    }

    if (acc[producto.categoria] === undefined) {
      acc[producto.categoria] = [producto];
    } else {
      acc[producto.categoria].push(producto);
    }
    return acc;
  },
  { "sin-categoria": [] },
);

const notas = [7, 3, 9, 5, 8, 10, 2];

const stats = notas.reduce(
  (acc, nota) => {
    acc.sum += nota;
    acc.cantidad++;
    if (nota > acc.max) acc.max = nota;
    if (nota < acc.min) acc.min = nota;
    return acc;
  },
  {
    sum: 0,
    min: notas[0] ? Infinity : null,
    max: notas[0] ? -Infinity : null,
    cantidad: 0,
  },
);

stats.promedio = stats.cantidad > 0 ? stats.sum / stats.cantidad : null;
