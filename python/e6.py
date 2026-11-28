"""
By: Gemini
Reto: "La Planificación de Conferencias" (Activity Selection Problem)
📝 Descripción del problema
Imagina que eres el organizador de un gran evento de tecnología y has
recibido una lista con varias propuestas de conferencias. Cada conferencia
tiene un horario de inicio y un horario de fin.

Dado que solo cuentas con una sola sala, dos conferencias no pueden
llevar tu sala al mismo tiempo (es decir, si una charla termina a las 14:00,
otra puede empezar exactamente a las 14:00, pero no antes).

Tu objetivo es maximizar el número total de conferencias que se pueden
llevar a cabo en la sala sin que se encimen.

📥 Entrada
Una lista de intervalos donde cada elemento representa una conferencia
en el formato [inicio, fin].

Ejemplo de entrada:

Python
conferencias = [[1, 3], [2, 4], [3, 5], [0, 6], [5, 7], [8, 9]]
📤 Salida esperada
Un número entero que indique la cantidad máxima de conferencias compatibles
que se pueden realizar.

Para el ejemplo anterior, la salida correcta sería 4.
(Una combinación válida de 4 conferencias sería: [1, 3], [3, 5], [5, 7] y [8, 9]).
"""


def planificar_conferencias(conferencias: list) -> int:
    conferencias_ordenadas = sorted(conferencias, key=lambda c: c[1])
    cantidad = 0
    l = []
    ultima_hora = 0
    for c in conferencias_ordenadas:
        if c[0] >= ultima_hora:
            cantidad += 1
            ultima_hora = c[1]
            l.append(c)

    return {"cantidad": cantidad, "lista": l}


# print(planificar_conferencias([(1, 3), (2, 5), (3, 9), (6, 8)]))

"""
incio: 2026-10-13 04:01:04.537416
fin: 2026-10-13 04:41:45.771732
duracion: 00:40:41
"""


"""
notas: implemente el algoritmo voráz, pero antes use el concepto de ordenación.
por que el algorimo voraz necesariamente necesita recibir una lista ordenada.
"""
