"""
link: https://www.codewars.com/kata/51c8e37cee245da6b40000bd/train/python

Completa la solución para que elimine todo el texto
que sigue a cualquiera de los marcadores de comentario
proporcionados. También se deben eliminar los espacios
en blanco al final de la línea.

Ejemplo:

Dada una cadena de entrada de:

apples, pears # and bananas/n
grapes/n
bananas !apples

El resultado esperado sería:

apples, pears /n
grapes/n
bananas
"""


def strip_comments(strng, markers):
    res = ""
    markers_set = set(markers)
    ignore = False
    spaces = ""
    idx = 0
    while idx < len(strng):
        c = strng[idx]

        if c == "\t":
            res += c
            idx += 1
            continue

        if c == "\n":
            ignore = False
            res += c
            idx += 1
            continue

        if c in markers_set:
            ignore = True
            spaces = ""

        if not ignore:
            if c == " ":
                spaces += " "
            elif c != " " and len(spaces):
                res += spaces
                spaces = ""
                res += c
            else:
                res += c

        idx += 1

    if res[0] == "\t" and res[1] == "\n":
        return res[1:]
    return res


# print(
#     strip_comments(
#         "\t? cherries\n. cherries strawberries\navocados strawberries pears",
#         ["^", ",", "#", "=", "?", ".", "'", "@", "-"],
#     )
# )


"""
inicio: 2026-10-12 01:16:24.623134
fin: 2026-10-12 02:25:34.132568
duración: 01:09:09
"""

"""
notas: 
me complique muchismo de más, era simplemte usar el método de separación split.
quize hacerlo todo en una sola pasada, pero era mejor fraccionarlo

2.
el método de rstrip() sirve para quitar todos los tabs y comentarios, que fue algo con 
lo que estuve batallando y tuve que hacer parches raros para que funcionará
"""

"""
conclusión: 
En este reto me fue mal, exageré en la solución y contrui una función
compleja dificil de mantener y de leer.
"""
