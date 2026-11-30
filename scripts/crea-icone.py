"""Icona del sito (scheda del browser, telefono) e immagine che accompagna il link.

Uso:  python3 -I scripts/crea-icone.py
"""
import site
import sys
from pathlib import Path

sys.path.append(site.getusersitepackages())
from PIL import Image, ImageDraw, ImageFilter, ImageOps

PUBBLICA = Path(__file__).resolve().parent.parent / "public"
FONDO = (27, 29, 19)       # verde scuro del pie' di pagina
AVORIO = (246, 242, 233)

segno = Image.open(PUBBLICA / "brand/cipressi-bianco.png").convert("RGBA").getchannel("A")


def icona(lato, tondo=True, ingrossa=0, margine=0.12):
    grande = 1024
    a = segno.resize((segno.width * 3, segno.height * 3), Image.LANCZOS)
    if ingrossa:               # nelle misure piccole i tratti sottili sparirebbero
        a = a.filter(ImageFilter.MaxFilter(ingrossa))
    largo = round(grande * (1 - 2 * margine))
    a = a.resize((largo, round(a.height * largo / a.width)), Image.LANCZOS)
    tela = Image.new("RGBA", (grande, grande), FONDO + (255,))
    tela.paste(Image.new("RGBA", a.size, AVORIO + (255,)), ((grande - a.width) // 2, (grande - a.height) // 2), a)
    if tondo:
        m = Image.new("L", (grande, grande), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, grande - 1, grande - 1], radius=230, fill=255)
        tela.putalpha(m)
    return tela.resize((lato, lato), Image.LANCZOS)


piccole = [icona(n, ingrossa=21 if n < 24 else 15, margine=0.07) for n in (16, 32, 48)]
piccole[2].save(PUBBLICA / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=piccole[:2])
icona(192, ingrossa=5).save(PUBBLICA / "icon-192.png")
icona(180, tondo=False, ingrossa=5, margine=0.15).convert("RGB").save(PUBBLICA / "apple-touch-icon.png")

# immagine del link condiviso: la cantina al tramonto con il logo al centro
foto = ImageOps.fit(Image.open(PUBBLICA / "foto/cantina.webp").convert("RGB"), (1200, 630), Image.LANCZOS, centering=(0.5, 0.45))
foto = Image.blend(foto, Image.new("RGB", foto.size, (10, 12, 6)), 0.34)
alone = Image.new("L", foto.size, 0)
ImageDraw.Draw(alone).ellipse([250, 60, 950, 570], fill=120)
foto = Image.composite(Image.new("RGB", foto.size, (10, 12, 6)), foto, alone.filter(ImageFilter.GaussianBlur(110)))
logo = Image.open(PUBBLICA / "brand/logo-bianco.png").convert("RGBA")
logo = logo.resize((520, round(logo.height * 520 / logo.width)), Image.LANCZOS)
foto.paste(logo, ((1200 - logo.width) // 2, (630 - logo.height) // 2), logo)
foto.save(PUBBLICA / "og.jpg", quality=88, optimize=True, progressive=True)
for n in ("favicon.ico", "icon-192.png", "apple-touch-icon.png", "og.jpg"):
    print(n, Image.open(PUBBLICA / n).size, (PUBBLICA / n).stat().st_size // 1024, "KB")
