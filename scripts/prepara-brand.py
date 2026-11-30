"""Prepara il logo (materiali/originali) e le bottiglie (materiali/bottiglie-hd)."""
import site
import sys
from pathlib import Path

sys.path.append(site.getusersitepackages())
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "materiali" / "originali"


def logo():
    im = Image.open(SRC / "logo.png").convert("RGB")
    w, h = im.size
    out = Image.new("RGBA", (w, h))
    white = Image.new("RGBA", (w, h))
    px, po, pw = im.load(), out.load(), white.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            ink = 255 - min(r, g, b)
            if ink < 6:
                continue
            gold = (r - b) > 40
            base = (187, 156, 70) if gold else (84, 84, 73)
            full = 255 - min(base)
            a = min(255, round(ink * 255 / full))
            po[x, y] = (*base, a)
            pw[x, y] = (255, 255, 255, a)
    box = out.getbbox()
    out.crop(box).save(ROOT / "public/brand/logo.png")
    white.crop(box).save(ROOT / "public/brand/logo-bianco.png")
    # solo il segno dei cipressi (parte alta)
    mark = out.crop((0, 0, w, 296))
    b2 = mark.getbbox()
    mark.crop(b2).save(ROOT / "public/brand/cipressi.png")
    white.crop((0, 0, w, 296)).crop(b2).save(ROOT / "public/brand/cipressi-bianco.png")


def bottle(name):
    """Bottiglie in alta risoluzione dal sito della cantina, gia' trasparenti."""
    im = Image.open(ROOT / "materiali" / "bottiglie-hd" / f"{name}.png").convert("RGBA")
    im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())
    if im.height > 2000:
        im = im.resize((round(im.width * 2000 / im.height), 2000), Image.LANCZOS)
    im.save(ROOT / f"public/bottiglie/{name}.webp", quality=93, method=6)
    print(name, im.size)


logo()
for n in ["villanoviana", "ferrugo", "sant-uberto", "imeneo", "ebesco", "teia"]:
    bottle(n)
