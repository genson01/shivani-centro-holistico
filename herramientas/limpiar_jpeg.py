"""Quita los metadatos de un JPEG, o verifica que no tenga.

Uso:
    python3 limpiar_jpeg.py entrada.jpg salida.jpg   copia sin metadatos
    python3 limpiar_jpeg.py --verificar foto.jpg ... revisa una o más fotos

Un JPEG es una serie de "segmentos" (cada uno empieza con el byte 0xFF y un
marcador) y después los datos comprimidos de la imagen. Los metadatos viven
en segmentos de la CABECERA; por eso solo leemos hasta el inicio de la imagen
(marcador 0xDA). Buscar "GPS" en todo el archivo da falsos positivos: esas
letras pueden aparecer de casualidad dentro de los datos comprimidos.

Se quitan:
    APP1  (0xE1)  EXIF y XMP: GPS, modelo del celular, fecha y hora
    APP10 (0xEA)  datos de Apple
    APP13 (0xED)  IPTC (Photoshop): puede llevar autor, título, ubicación
Se conserva APP2 (0xE2): el perfil de color ICC, para que los colores se vean bien.
"""
import sys

QUITAR = {0xE1: 'EXIF/XMP', 0xEA: 'Apple', 0xED: 'IPTC'}


def segmentos(datos):
    """Devuelve (marcador, inicio, fin) de cada segmento de la cabecera."""
    assert datos[:2] == b'\xff\xd8', 'no es un JPEG'
    i = 2
    while datos[i + 1] != 0xDA:  # 0xDA = empiezan los datos de la imagen
        largo = int.from_bytes(datos[i + 2:i + 4], 'big')
        yield datos[i + 1], i, i + 2 + largo
        i += 2 + largo


def limpiar(entrada, salida):
    datos = open(entrada, 'rb').read()
    limpio = bytearray(datos[:2])
    ultimo = 2
    for marcador, inicio, fin in segmentos(datos):
        if marcador not in QUITAR:
            limpio += datos[inicio:fin]
        ultimo = fin
    limpio += datos[ultimo:]  # la imagen en sí, intacta
    open(salida, 'wb').write(limpio)


def verificar(ruta):
    datos = open(ruta, 'rb').read()
    encontrados = [QUITAR[m] for m, _, _ in segmentos(datos) if m in QUITAR]
    if encontrados:
        print(f'TIENE METADATOS ({", ".join(encontrados)}): {ruta}')
        return False
    print(f'ok: {ruta}')
    return True


if __name__ == '__main__':
    if sys.argv[1] == '--verificar':
        resultados = [verificar(ruta) for ruta in sys.argv[2:]]
        sys.exit(0 if all(resultados) else 1)
    limpiar(sys.argv[1], sys.argv[2])
