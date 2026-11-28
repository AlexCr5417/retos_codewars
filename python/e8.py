"""
link: https://www.codewars.com/kata/52a89c2ea8ddc5547a000863/train/python
Se te proporciona un nodo que marca el inicio de una lista enlazada.
Esta lista contiene un elemento colgante y un bucle. Tu objetivo es determinar la longitud del bucle.

Por ejemplo, en la siguiente imagen, el tamaño de la pieza colgante es 3 y el tamaño del lazo es 12:
# Use the `next' attribute to get the following node
node.next
Notas:

¡NO mute los nodos!
En algunos casos, puede haber simplemente un bucle, sin ninguna pieza colgante.
"""


def solution(node):
    nodos = {}
    node_temp = node
    i = 1

    while node_temp is not None:  
        if nodos.get(node_temp.next):
            break   

        nodos[node_temp] = i
        node_temp = node_temp.next 
        i += 1

    return i - nodos.get(node_temp.next) + 1


"""
inicio: 2026-10-16 14:29:01.536262
fin: 2026-10-16 15:37:56.416949
duracion: 01:08:55
"""

"""
notas:

"""