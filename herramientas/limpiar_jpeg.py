"""Copia un JPEG quitando los segmentos de metadatos APP1 (EXIF/XMP: GPS, modelo, fecha)
y APP10 (rotación de Apple). Conserva el perfil de color ICC (APP2)."""
import sys

QUITAR = {0xE1, 0xEA}

def limpiar(entrada, salida):
    d = open(entrada, 'rb').read()
    assert d[:2] == b'\xff\xd8', 'no es JPEG'
    out = bytearray(d[:2])
    i = 2
    while True:
        marcador = d[i + 1]
        if marcador == 0xDA:  # inicio de los datos de imagen: copiar el resto tal cual
            out += d[i:]
            break
        largo = int.from_bytes(d[i + 2:i + 4], 'big')
        if marcador not in QUITAR:
            out += d[i:i + 2 + largo]
        i += 2 + largo
    open(salida, 'wb').write(out)

if __name__ == '__main__':
    limpiar(sys.argv[1], sys.argv[2])
