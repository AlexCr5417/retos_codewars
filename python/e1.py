"""
link: https://www.codewars.com/kata/525c65e51bf619685c000059/train/python
A Pete le gusta hornear pasteles. Tiene algunas recetas e ingredientes.
Desafortunadamente, no se le dan bien las matemáticas.
¿Puedes ayudarle a calcular cuántos pasteles podría hornear con sus recetas?

Escribe una función cakes()que tome dos parámetros:

los ingredientes de la receta (un diccionario)
los ingredientes disponibles (también un diccionario)
y devuelve la cantidad máxima de pasteles que Pete puede hornear (entero).
Para simplificar, no se utilizan unidades para las cantidades
(por ejemplo, 1 libra de harina o 200 gramos de azúcar se representan simplemente como 1 o 200).
Los ingredientes que no están presentes en los objetos se consideran como 0.

Ejemplos:

# must return 2
cakes({"flour": 500, "sugar": 200, "eggs": 1}, {"flour": 1200, "sugar":
 1200, "eggs": 5, "milk": 200})
# must return 0
cakes({"apples": 3, "flour": 300, "sugar": 150, "milk": 100, "oil": 100},
{"sugar": 500, "flour": 2000, "milk": 2000})

"""

import math as Lalgo


def cakes(receta: dict, ingredientes: dict) -> bool:
    cant_min_cakes = None
    for key, value in receta.items():
        if cant_min_cakes == 0:
            return 0

        ing = ingredientes.get(key)

        if ing is None:
            return 0

        cant_cakes = Lalgo.floor(ing / value)

        if cant_min_cakes == None:
            cant_min_cakes = cant_cakes

        cant_min_cakes = min(cant_min_cakes, cant_cakes)

    return cant_min_cakes





12789

1. 12789 / 10 = 1278.9
2. 1278.9 / 10 = 127.89
3. 127.89 / 10 = 12.789
4. 12.789 / 10 = 1.2789
5. 1.2789 / 10 = .127810000

10000 
1. 10000 / 10 = 1000.0
2. 10000 / 10 = 100.00
3. 10000 / 10 = 10.000
4. 10000 / 10 = 1.0000
5. 10000 / 10 = .10000