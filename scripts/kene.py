# Prepara el kené del SIGA de la UNIA (public/media/kene) para el perfil: quita el blanco (transparente) y
# hace una versión para fondo oscuro que aclara las líneas sin perder el tono.
import sys, numpy as np
from PIL import Image
# Uso: python3 scripts/kene.py <unia>/public/media/kene assets/kene
origen, destino = sys.argv[1], sys.argv[2]

def lin(c): return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def delin(c): c = np.clip(c, 0, 1); return np.where(c <= 0.0031308, 12.92 * c, 1.055 * c ** (1 / 2.4) - 0.055)
def a_oklab(rgb):
    r, g, b = [lin(rgb[..., i]) for i in range(3)]
    l = np.cbrt(0.4122214708*r + 0.5363325363*g + 0.0514459929*b); m = np.cbrt(0.2119034982*r + 0.6806995451*g + 0.1073969566*b); s = np.cbrt(0.0883024619*r + 0.2817188376*g + 0.6299787005*b)
    return np.stack([0.2104542553*l + 0.7936177850*m - 0.0040720468*s, 1.9779984951*l - 2.4285922050*m + 0.4505937099*s, 0.0259040371*l + 0.7827717662*m - 0.8086757660*s], -1)
def de_oklab(lab):
    L, A, B = lab[..., 0], lab[..., 1], lab[..., 2]
    l = (L + 0.3963377774*A + 0.2158037573*B) ** 3; m = (L - 0.1055613458*A - 0.0638541728*B) ** 3; s = (L - 0.0894841775*A - 1.2914855480*B) ** 3
    return np.stack([delin(4.0767416621*l - 3.3077115913*m + 0.2309699292*s), delin(-1.2684380046*l + 2.6097574011*m - 0.3413193965*s), delin(-0.0041960863*l - 0.7034186147*m + 1.7076147010*s)], -1)

def sin_blanco(im):
    rgb = np.asarray(im.convert('RGB'), dtype=np.float64) / 255
    a = np.max(1 - rgb, axis=-1)
    c = np.where(a[..., None] > 0, (rgb - (1 - a[..., None])) / np.maximum(a[..., None], 1e-6), 0)
    return np.clip(c, 0, 1), a

# Se guardan al doble del tamaño en que se ven y con paleta: es dibujo de
# línea, así que 32 o 64 colores bastan y pesan una fracción de un PNG completo.
def guardar(c, a, nombre, ancho=None, alto=None, colores=64):
    rgba = np.dstack([c, a]); im = Image.fromarray((rgba * 255 + 0.5).astype(np.uint8), 'RGBA')
    if ancho: im = im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)
    else: im = im.resize((round(im.width * alto / im.height), alto), Image.LANCZOS)
    im.quantize(colors=colores, method=Image.Quantize.FASTOCTREE).save(f'{destino}/{nombre}.png', optimize=True)
    print(nombre, im.size)

def para_oscuro(c):
    lab = a_oklab(c); L = lab[..., 0]
    lab[..., 0] = np.maximum(L, 0.95 - 0.6 * L)  # negro → claro; los colores vivos casi no cambian
    return de_oklab(lab)

trama = Image.open(f'{origen}/kene-trama.webp'); c, a = sin_blanco(trama)
guardar(c, a, 'trama-claro', 400); guardar(para_oscuro(c), a, 'trama-oscuro', 400)
for nombre in ('kene-franja', 'kene-franja-abajo'):
    c, a = sin_blanco(Image.open(f'{origen}/{nombre}.webp')); corto = nombre.replace('kene-', '')
    guardar(c, a, f'{corto}-claro', alto=80); guardar(para_oscuro(c), a, f'{corto}-oscuro', alto=80)
