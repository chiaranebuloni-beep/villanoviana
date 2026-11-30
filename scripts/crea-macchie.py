"""Schizzi di vino dietro le bottiglie, uno per vino e nel suo colore.

La forma si disegna grande (nucleo, lingue, gocce), poi si sfoca e si ritaglia
con una soglia: i bordi diventano tondi come quelli di un liquido.
"""
import math
import random
import site
import sys
from pathlib import Path

sys.path.append(site.getusersitepackages())
from PIL import Image, ImageChops, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "public" / "brand"
S = 2400      # dimensione di lavoro
FINE = 1100   # dimensione salvata

VINI = {  # slug: (colore, opacita', seme)
    "villanoviana": ((98, 14, 32), 0.96, 11),
    "ferrugo": ((112, 22, 30), 0.95, 63),
    "sant-uberto": ((128, 17, 40), 0.95, 4),
    "imeneo": ((146, 27, 42), 0.94, 29),
    "ebesco": ((122, 24, 76), 0.93, 8),
    "teia": ((214, 186, 88), 0.82, 17),
}


def punto(ang, r):
    return (S / 2 + math.cos(ang) * r, S / 2 + math.sin(ang) * r)


def cerchio(d, p, r):
    d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=255)


def forma(seme):
    random.seed(seme)
    m = Image.new("L", (S, S), 0)
    d = ImageDraw.Draw(m)
    R = S * 0.235
    onde = [(k, random.uniform(0, 6.28), random.uniform(0.05, 0.2) / (1 + k / 4)) for k in (2, 3, 4, 7, 11, 17)]
    nucleo = []
    for i in range(720):
        a = 2 * math.pi * i / 720
        r = R * (1 + sum(amp * math.sin(k * a + f) for k, f, amp in onde))
        nucleo.append(punto(a, r))
    d.polygon(nucleo, fill=255)
    # il vino schizza soprattutto in due o tre direzioni
    verso = random.uniform(0, 6.28)
    ciuffi = [verso, verso + random.uniform(2.3, 3.3), verso + random.uniform(4.2, 5.0)]

    def direzione():
        return random.uniform(0, 6.28) if random.random() < 0.18 else random.choice(ciuffi) + random.gauss(0, 0.33)

    for _ in range(17):  # lingue di lunghezza molto diversa, spesso storte
        a = direzione()
        r0 = R * 0.78
        r1 = R * (1.02 + min(0.85, random.expovariate(3.6)))
        largo = random.uniform(0.03, 0.15)
        storto = random.gauss(0, 0.06)
        punta = random.uniform(S * 0.004, S * 0.016)
        meta = (r0 + r1) / 2
        d.polygon([punto(a - largo, r0), punto(a - largo * 0.34 + storto / 2, meta), punto(a - largo * 0.12 + storto, r1),
                   punto(a + largo * 0.12 + storto, r1), punto(a + largo * 0.34 + storto / 2, meta), punto(a + largo, r0)], fill=255)
        cerchio(d, punto(a + storto, r1), punta)
        passo = r1
        for _ in range(random.choice([0, 1, 1, 2, 3])):  # gocce che proseguono la lingua
            passo += punta * random.uniform(2.4, 6)
            punta *= random.uniform(0.5, 0.82)
            if passo < R * 2.05:
                cerchio(d, punto(a + storto * 1.4 + random.gauss(0, 0.015), passo), punta)
    for _ in range(5):  # pozze e macchie vicine
        a, r = direzione(), R * random.uniform(1.2, 1.65)
        c = punto(a, r)
        taglia = random.uniform(0.5, 1.25)
        for _ in range(6):
            cerchio(d, (c[0] + random.gauss(0, S * 0.018 * taglia), c[1] + random.gauss(0, S * 0.018 * taglia)), random.uniform(S * 0.008, S * 0.028) * taglia)
    for _ in range(150):  # spruzzi fini
        a = direzione()
        r = R * (1.1 + min(0.95, random.expovariate(2.6)))
        cerchio(d, punto(a, r), random.choice([4, 4, 5, 5, 6, 7, 9, 13]) * S / 2400)
    return m


def nuvole(lato, contrasto):
    """Rumore morbido a bassa frequenza, centrato su 128."""
    n = Image.effect_noise((lato, lato), contrasto)
    return n.resize((S, S), Image.BICUBIC).filter(ImageFilter.GaussianBlur(S / lato / 3))


def macchia(slug, colore, opacita, seme):
    chiaro = 0.9 if colore[1] > 100 else 0.74  # orlo piu' tenue sul bianco
    morbida = forma(seme).filter(ImageFilter.GaussianBlur(7))
    morbida = ImageChops.add(morbida, nuvole(150, 34), scale=1, offset=-128)
    netta = morbida.point(lambda v: max(0, min(255, (v - 108) * 9)))
    # orlo: il vino che asciuga si raccoglie sul bordo
    dentro = netta.filter(ImageFilter.GaussianBlur(26))
    orlo = ImageChops.subtract(netta, dentro).filter(ImageFilter.GaussianBlur(3))
    velo = ImageChops.add(nuvole(11, 62), nuvole(34, 38), scale=2)
    piani = []
    for c in colore:
        base = velo.point(lambda v, c=c: max(0, min(255, round(c * (1 + (v - 128) / 270)))))
        scuro = Image.new("L", (S, S), round(c * chiaro))
        piani.append(Image.composite(scuro, base, orlo.point(lambda v: min(255, round(v * 1.4)))))
    alfa = velo.point(lambda v: max(0, min(255, round(255 * opacita * (0.93 + (v - 128) / 700)))))
    alfa = ImageChops.multiply(netta, ImageChops.lighter(alfa, orlo.point(lambda v: min(255, round(v * 1.4)))))
    img = Image.merge("RGBA", (*piani, alfa))
    img.resize((FINE, FINE), Image.LANCZOS).save(OUT / f"macchia-{slug}.webp", quality=90, method=6)
    print("macchia", slug)


for slug, dati in VINI.items():
    macchia(slug, *dati)
