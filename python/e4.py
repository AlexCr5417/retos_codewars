"""
link: https://www.codewars.com/kata/514a024011ea4fb54200004b/train/python
Escribe una función que, al recibir una URL como cadena de texto,
extraiga únicamente el nombre de dominio y lo devuelva como cadena de texto.

Por ejemplo:

* url = "http://github.com/carbonfive/raygun" -> domain name = "github"
* url = "http://www.zombie-bites.com"         -> domain name = "zombie-bites"
* url = "https://www.cnet.com"                -> domain name = cnet"
"""


def domain_name(url):
    d = url.split(".")
    if url[:4] == "http":
        d = url.split("/")[2].split(".")

    return d[1] if d[0] == "www" else d[0]


"""
inicio: 2026-10-10 02:04:08.700040
fin: 2026-10-10 02:30:33.947714
duración: 00:26:25

notas:
1.
Simplemte resaltar el uso de el método split de strings,
para convertir en arrays por separador.
"""
