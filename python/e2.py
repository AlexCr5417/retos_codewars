"""
link: https://www.codewars.com/kata/52685f7382004e774f0001f7/train/python
Escribe una función que reciba como entrada un número entero no negativo
(segundos) y devuelva el tiempo en un formato legible para humanos ( HH:MM:SS).

HH= horas, rellenadas a 2 dígitos, rango: 00 - 99
MM= minutos, rellenados a 2 dígitos, rango: 00 - 59
SS= segundos, rellenados a 2 dígitos, rango: 00 - 59
El tiempo máximo nunca supera los 359999 ( 99:59:59)

Puedes encontrar algunos ejemplos en los dispositivos de prueba.
"""

import math
def make_readable(seconds):
    hours = math.floor(seconds / 3600)
    minutes = math.floor((seconds - hours * 3600) / 60)
    seconds2 = seconds - (hours * 3600) - (minutes * 60)
    return  f"{hours:02d}:{minutes:02d}:{seconds2:02d}"


from datetime import datetime
print(datetime.now())
print(datetime.time(datetime.now()))