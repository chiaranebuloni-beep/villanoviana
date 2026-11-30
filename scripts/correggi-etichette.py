"""Foto da studio mandate dall'utente, con le parole sbagliate sostituite.

Su Ebesco, Imeneo e Villanoviana alcune scritte erano errate ("Fescana",
"Goografica", "Denonniazione", una T che sembrava una F): si cancellano e si
ricopiano, come solo inchiostro, dalle foto vere delle bottiglie
(materiali/originali/<vino>-hd-sito.png).

Uso:  python3 -I scripts/correggi-etichette.py
poi:  python3 -I scripts/prepara-brand.py
"""
import site
import sys
from pathlib import Path

sys.path.append(site.getusersitepackages())
from PIL import Image, ImageChops, ImageFilter

Image.MAX_IMAGE_PIXELS = 120_000_000
ROOT = Path(__file__).resolve().parent.parent
ALTA = 2000


def bottiglia(percorso):
    im = Image.open(ROOT / percorso).convert("RGBA")
    im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())
    return im.resize((round(im.width * ALTA / im.height), ALTA), Image.LANCZOS)


def lum(p):
    return 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]


def percentile(v, q):
    v = sorted(v)
    return v[min(len(v) - 1, int(q * len(v)))]


def parabola(punti):
    (x0, y0), (x1, y1), (x2, y2) = punti

    def f(x):
        return (y0 * (x - x1) * (x - x2) / ((x0 - x1) * (x0 - x2))
                + y1 * (x - x0) * (x - x2) / ((x1 - x0) * (x1 - x2))
                + y2 * (x - x0) * (x - x1) / ((x2 - x0) * (x2 - x1)))
    return f


def riscrivi(dest, orig, area, da, chiaro=False, fascia=None, escludi=None):
    """area: riquadro da riscrivere sulla foto nuova (x0, y0, x1, y1).
    da: funzione che, per un punto della foto nuova, dice dove leggerlo su quella vera.
    chiaro: True per scritte chiare su fondo scuro.
    fascia: (curva, mezza altezza) per lavorare solo attorno a una riga incurvata."""
    x0, y0, x1, y1 = area
    d, o = dest.load(), orig.convert("RGB")

    def limiti(x):
        if not fascia:
            return y0, y1
        c, h = fascia
        return round(c(x) - h), round(c(x) + h)

    dentro = [(x, y) for x in range(x0, x1) for y in range(*limiti(x))]
    # lettura sulla foto vera, con interpolazione
    grande = o.resize((o.width * 4, o.height * 4), Image.BICUBIC).load()

    def leggi(x, y):
        sx, sy = da(x, y)
        return grande[round(sx * 4), round(sy * 4)]

    veri = [lum(leggi(x, y)) for x, y in dentro]
    nuovi = [d[x, y][:3] for x, y in dentro]
    basso, alto = percentile(veri, 0.03), percentile(veri, 0.97 if chiaro else 0.80)
    # colore dell'inchiostro preso dalla foto nuova
    ordinati = sorted(nuovi, key=lum, reverse=chiaro)[: max(20, len(nuovi) // 25)]
    inchiostro = tuple(sum(p[i] for p in ordinati) / len(ordinati) for i in range(3))
    # si cancella la scritta: ogni colonna si riempie fra il fondo sopra e quello sotto
    fondo = {}
    for x in range(x0, x1):
        a, b = limiti(x)

        def campione(y):
            q = [d[min(max(x + dx, 0), dest.width - 1), y + dy][:3] for dx in range(-4, 5) for dy in (-1, 0, 1)]
            return tuple(percentile([p[i] for p in q], 0.25 if chiaro else 0.75) for i in range(3))
        su, giu = campione(a - 2), campione(b + 1)
        for y in range(a, b):
            k = (y - a) / max(1, b - a - 1)
            fondo[x, y] = tuple(su[i] * (1 - k) + giu[i] * k for i in range(3))
    for (x, y), v in zip(dentro, veri):
        t = (v - basso) / max(1, alto - basso) if chiaro else (alto - v) / max(1, alto - basso)
        t = min(1.0, max(0.0, (t - 0.12) / 0.76))
        if escludi and escludi(x, y):
            t = 0.0
        f = fondo[x, y]
        d[x, y] = tuple(round(f[i] * (1 - t) + inchiostro[i] * t) for i in range(3)) + (d[x, y][3],)


def salva(im, nome):
    im.save(ROOT / "materiali/bottiglie-hd" / f"{nome}.png")
    print(nome, im.size)


# Ebesco: "Toscana" e "Indicazione geografica tipica"
n, v = bottiglia("materiali/originali/studio/ebesco.webp"), bottiglia("materiali/originali/ebesco-hd-sito.png")
k = (421 - 167) / (367 - 118)
riscrivi(n, v, (160, 1124, 428, 1193), lambda x, y: (118 + (x - 167) / k, 1161 + (y - 1172) / k))
# in fondo al vetro la scritta in rilievo era storpiata ("73cl 5"): si spegne
fondo_vetro = (80, 1890, 400, 1952)
pezzo = n.crop(fondo_vetro)
liscio = pezzo.convert("RGB").filter(ImageFilter.MedianFilter(17))
scuro = ImageChops.darker(pezzo.convert("RGB"), liscio).convert("RGBA")
scuro.putalpha(pezzo.getchannel("A"))
n.paste(scuro, fondo_vetro[:2])
salva(n, "ebesco")

# Imeneo: "Denominazione di origine controllata" (riga incurvata)
n, v = bottiglia("materiali/originali/studio/imeneo.webp"), bottiglia("materiali/originali/imeneo-hd-sito.png")
cn = parabola([(105, 1397.5), (285, 1402), (465, 1397)])
cv = parabola([(80, 1390.5), (263, 1401), (445, 1389)])
k = (479 - 92) / (460 - 66)


def da_imeneo(x, y):
    sx = 66 + (x - 92) / k
    return sx, cv(sx) + (y - cn(x)) / k


# escluso il punto in cui sulla foto vera scende la coda della "g" di Bolgheri
riscrivi(n, v, (86, 0, 486, 0), da_imeneo, fascia=(cn, 11.5),
         escludi=lambda x, y: 205 < x < 255 and y < cn(x) - 8.6)
salva(n, "imeneo")

# Villanoviana: "Toscana"
n, v = bottiglia("materiali/originali/studio/villanoviana.webp"), bottiglia("materiali/originali/villanoviana-hd-sito.png")
kx = (380 - 228) / (333 - 192)
riscrivi(n, v, (222, 1347, 386, 1394), lambda x, y: (192 + (x - 228) / kx, 1344 + (y - 1353)), chiaro=True)
salva(n, "villanoviana")
