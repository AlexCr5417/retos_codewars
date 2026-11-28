"""
link: https://www.codewars.com/kata/530e15517bc88ac656000716/train/python
ROT13 es un cifrado sencillo de sustitución de letras
que reemplaza una letra por la que se encuentra 13 letras
 después en el alfabeto. ROT13 es un ejemplo del cifrado César.

Crea una función que reciba una cadena de texto
 y devuelva la cadena cifrada con Rot13.

Si la cadena contiene caracteres que no son letras,
 deben mantenerse tal cual en la salida. Solo las letras
 del alfabeto ASCII deben desplazarse, como en la implementación original de Rot13.
"""


def rot13(message):
    res = ""
    for c in message:
        n = ord(c)
        if n >= 65 and n <= 90: 
            res += chr(65 + ((n + 13 - 65) % 26))
        elif n >= 97 and n <= 122:
            res += chr(97 + ((n + 13 - 97) % 26))
        else:
            res += c

    return res


# #ejemplos de uso----------
print(rot13("aA bB zZ 1342 *!?%"))


"""
inicio: 2026-10-09 04:10:44.773657
fin: 2026-10-09 06:10:15.206497
duración: 01:59:30

notas:
1. 
    Aprendi más acerca de la aritmética modular, y de como calcular cosas
    que se repiten de manera circular.
    Y eso fue la razón por la que tarde tanto.
2.
    Aprendi a usar las funciones de ord() que recibe un caracter y te devuelve 
    el valor ascci.
    Y la función chr() que le entregas un número y te devuelve un caracter.
"""
