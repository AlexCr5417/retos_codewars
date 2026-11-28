"""
link: https://www.codewars.com/kata/52b7ed099cdc285c300001cd/train/python
Escribe una función llamada sumIntervals/ sum_intervalsque acepte un arreglo de intervalos y
 devuelva la suma de las longitudes de todos los intervalos. Los intervalos superpuestos solo
 deben contarse una vez.

Intervalos
Los intervalos se representan mediante un par de números enteros en forma de matriz.
El primer valor del intervalo siempre será menor que el segundo. Ejemplo de intervalo:
 [1, 5]es un intervalo de 1a 5. La longitud de este intervalo es 4.

Intervalos superpuestos
Lista que contiene intervalos superpuestos:

[
   [1, 4],
   [7, 10],
   [3, 5]
]
La suma de las longitudes de estos intervalos es 7. Dado que [1, 4]y [3, 5]se superponen,
 podemos tratar el intervalo como [1, 5], que tiene una longitud de 4.

Ejemplos:
sumIntervals( [
   [1, 2],
   [6, 10],
   [11, 15]
] ) => 9

sumIntervals( [
   [1, 4],
   [7, 10],
   [3, 5]
] ) => 7

sumIntervals( [
   [1, 5],
   [10, 20],
   [1, 6],
   [16, 19],
   [5, 11]
] ) => 19

sumIntervals( [
   [0, 20],
   [-100000000, 10],
   [30, 40]
] ) => 100000030
Pruebas con intervalos amplios
Tu algoritmo debería poder manejar intervalos grandes. Todos los intervalos probados
son subconjuntos del rango [-1000000000, 1000000000].
"""


def sum_of_intervals(intervals):
    n = []
    for a, b in sorted(intervals):
        if len(n) == 0:
            n.append([a, b])
            continue
        if a <= n[-1][1]:
            n[-1] = [min(a, n[-1][0]), max(b, n[-1][1])]
        else:
            n.append([a, b])

    return sum(abs(a - b) for a, b in n)

"""
inicio: 2026-10-17 15:03:07.449002
fin: 2026-10-17 16:01:02.538023
duracion: 0:57:55
"""


"""
1.
aprendi el concepto de desempaquetado al usar un bucle for
al recorrer un element iterable que contiene arrays puedo asignarle
directamente variables por su ubicacion. Me recordo al concepto de desestructuración de js}
2.
sobre el metodo sorted para poder acomodar una lista de valores en este caso de tuplas 
de menor a mayor o viceversa.
3.
Lo interesante del reto era ver que a la hora de unir las listas que se traslapan
el notar que el ordenarlas antes de hacer cualquier cosa era la mejor forma
de obtener las fusiones. Me costo y de echo no entendía bien el como funcionaba fusionarlas,
por lo que recorri a la ia para que me explicara como era la manera logica que se usa
para determinar que es y como se hace una función por traslape.
"""
