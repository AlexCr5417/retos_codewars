//link: https://www.codewars.com/kata/5786f020e55533ebb7000153/train/javascript
function deepReverse(l) {
  const res = [];
  for (let i = l.length - 1; i >= 0; i--) {
    let element = l[i];
    if (Array.isArray(element)) element = reverse(element);
    res.push(element);
  }
  return res;
}

/* 
inicio: 2026-11-20 00:23:30
fin: 2026-11-20 00:37:42
duracion: 00:14:12
*/

/* 
sobre el reto:
No hay mucho que decir solo que lo resolvi usando la recursividad
como herramienta principal. 
Por lo tanto la recursividad para resolver este tipo de problemas me ha 
echo ser más efectivo  y limpio a la hora de resolverlo.
En otro instante hubiese tardado bastante más tiempo resolviendolo.
*/