"""Trasforma le foto scelte (cartella foto/) in versioni leggere per il sito.

Mettere in foto/ gli originali del Drive, sciolti, in sottocartelle o nello zip
che Drive crea scaricando piu' file insieme. Poi:  npm run foto
"""
import io
import site
import sys
import zipfile
from pathlib import Path

sys.path.append(site.getusersitepackages())  # Pillow e' installato per l'utente
from PIL import Image, ImageEnhance, ImageOps

Image.MAX_IMAGE_PIXELS = 120_000_000  # foto da fotocamera, fino a 120 megapixel

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "foto"
OUT = ROOT / "public" / "foto"

# riquadro del sito -> nome del file originale
SCELTE = {
    "hero": ["_DSC3939.jpg", "_DSC3938.jpg"],  # filari e cielo (la seconda e' la riserva)
    "paesaggio": "DSC04207.jpg",        # vigna e pini (2024)
    "tenuta": "_DDR0365.jpg",           # Marco e Barbara si baciano (2025)
    "cantina": "_DDR0113.jpg",          # cantina al tramonto (2025)
    "esp-smart": "DSC04017.jpg",        # versata, abito rosso
    "esp-tre": "_DDR0029.jpg",          # versata nel calice
    "esp-premium": "_DDR0384.jpg",      # degustazione con tre calici
    "esp-signature": "DSC04145.jpg",    # tagliere
    "esp-verticale": "_DSC4081.jpg",    # barricaia
    "esp-bici": "_DSC3938.jpg",         # strada tra i filari
    "esp-spa": "_DSC4208.jpg",          # brindisi tra i filari
    "esp-rossi": "_DSC4331.jpg",        # bottiglia e calice sulla botte
    "esp-yoga": "_DDR0099.jpg",         # uliveto
    "esp-tramonto": "DSC03996.jpg",     # picnic sotto gli ulivi
    "esp-evento": "DSC04000.jpg",       # tavolo sotto la pergola
    # pagina "La tenuta": immagini che non compaiono in home
    "storia-apertura": "_DDR0116.jpg",
    "storia-origine": "_DDR0361-Modifica.jpg",
    "storia-cantina": "DSC04383.jpg",    # barricaia
    "invito": "_DDR0289.jpg",           # tavola con gli ospiti, in chiusura di pagina
    "olio": "_DSC4341.jpg",
    # galleria della home: scatti che non si vedono in nessun altro punto
    "gal-degustazione": "DSC04535.jpg",
    "gal-tramonto": "DSC04042.jpg",
    "gal-famiglia": "_DSC4362.jpg",
    "gal-cane": "_DDR0285.jpg",
    "gal-brindisi": "_DDR9868.jpg",
    "gal-assaggio": "DSC04010.jpg",
    "gal-cassetta": "DSC04056.jpg",
    "gal-tappi": "DSC04248.jpg",
    "gal-uva": "DSC04312.jpg",
    # aperture e contatti
    "testa-contatti": "_DDR9801.jpg",
    "testa-dispensa": "DSC03998.jpg",    # ramo carico di olive
    "testa-esperienze": "DSC04155.jpg",  # brindisi sul prato
    "contatti": "DSC03992.jpg",
    "aceto": "_DSC4349.jpg",
    # pagina "I vini": una foto vera per ogni vino
    "vino-villanoviana": "DSC04240.jpg",
    "vino-ferrugo": "_DSC4316.jpg",
    "vino-sant-uberto": "_DDR0065.jpg",
    "vino-imeneo": "_DSC4297.jpg",
    "vino-ebesco": "_DSC4284.jpg",
    "vino-teia": "_DSC4280.jpg",
}


# riquadro -> parte della foto da tenere (sinistra, alto, destra, basso, da 0 a 1)
RITAGLI = {
    "contatti": (0.12, 0.18, 0.98, 1.0),   # meno cielo bianco sopra il casale
    "paesaggio": (0.0, 0.0, 0.84, 0.50),   # solo vigna e pini: via il trattore rosso
}


# riquadri da intonare alla pagina: colori meno saturi, piu' caldi e leggeri
TENUI = set()


def ammorbidisci(im):
    im = ImageEnhance.Color(im).enhance(0.58)
    seppia = ImageOps.colorize(im.convert("L"), (0, 0, 0), (255, 255, 255), mid=(150, 128, 100))
    im = Image.blend(im, seppia, 0.14)
    im = ImageEnhance.Contrast(im).enhance(0.9)
    return ImageEnhance.Brightness(im).enhance(1.06)


def trova():
    """nome minuscolo -> funzione che apre il file."""
    tutte = {}
    for p in SRC.rglob("*"):
        if not p.is_file():
            continue
        if p.suffix.lower() == ".zip":
            z = zipfile.ZipFile(p)  # letto in memoria: niente viene estratto su disco
            for n in z.namelist():
                tutte[Path(n).name.lower()] = lambda z=z, n=n: io.BytesIO(z.read(n))
        else:
            tutte[p.name.lower()] = lambda p=p: p
    return tutte


OUT.mkdir(parents=True, exist_ok=True)
tutte = trova()
mancano = []
for slot, scelta in SCELTE.items():
    nomi = scelta if isinstance(scelta, list) else [scelta]
    nome = next((n for n in nomi if n.lower() in tutte), None)
    if nome != nomi[0]:
        mancano.append(nomi[0])
    if not nome:
        continue
    apri = tutte[nome.lower()]
    try:
        im = ImageOps.exif_transpose(Image.open(apri())).convert("RGB")
    except OSError:
        print("non e' una foto leggibile:", nome)
        mancano.append(nome)
        continue
    if slot in RITAGLI:
        s, a, d, b = RITAGLI[slot]
        im = im.crop((round(s * im.width), round(a * im.height), round(d * im.width), round(b * im.height)))
    lato = 2600 if slot in ("hero", "paesaggio", "storia-apertura", "invito", "testa-contatti", "testa-dispensa", "testa-esperienze", "olio", "aceto") else 1600
    im.thumbnail((lato, lato), Image.LANCZOS)
    if slot in TENUI:
        im = ammorbidisci(im)
    im.save(OUT / f"{slot}.webp", quality=80, method=6)
    print(f"{slot} <- {nome} {im.size}")
print(f"Foto di prima scelta: {len(SCELTE) - len(mancano)} di {len(SCELTE)}.")
if mancano:
    print("Mancano:", ", ".join(mancano))
