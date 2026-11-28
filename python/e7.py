"""
link: https://www.codewars.com/kata/51edd51599a189fe7f000015/train/python
Completa la función que

acepta dos matrices de enteros de igual longitud
compara el valor de cada miembro de una matriz
con el miembro correspondiente de la otra.
eleva al cuadrado la diferencia de valor absoluto entre esos dos valores.
y devuelve el promedio de la diferencia de valor absoluto al cuadrado entre
cada par de miembros.

Ejemplos
[1, 2, 3], [4, 5, 6]              -->   9   because (9 + 9 + 9) / 3
[10, 20, 10, 2], [10, 25, 5, -2]  -->  16.5 because (0 + 25 + 25 + 16) / 4
[-1, 0], [0, -1]                  -->   1   because (1 + 1) / 2
"""


def solution(array_a, array_b):
    suma = 0
    for i, num1 in enumerate(array_a):
        num2 = array_b[i]
        dif = abs(num1 - num2)
        suma += dif * dif

    return suma / len(array_a)



"""
inicio: 2026-10-16 14:00:48.588332
fin: 2026-10-16 14:10:48.588332
duracion: 00:10:00
"""

"""
nota: nada que decir realmente
"""
