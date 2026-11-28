"""Optimise les photos : vraies photos Dabali Xpress (assets-src/real) + illustrations Unsplash (public/media/photos)."""
from pathlib import Path
from PIL import Image, ImageOps

REAL = {
    "angre-comptoir": "r03", "angre-plats": "r02",
    "riviera-mur-vegetal": "r04", "riviera-salle": "r06", "riviera-salle-2": "r07", "riviera-banquettes": "r05", "riviera-fresque": "r08",
    "palm-facade": "r09", "palm-facade-2": "r10", "palm-salle": "r11", "palm-salle-2": "r12",
    "bouake-facade": "r13", "bouake-mur": "r15", "bouake-salle": "r16", "bouake-salle-2": "r17", "bouake-terrasse": "r18",
    "bingerville-facade": "r19", "bingerville-mur": "r20", "bingerville-escalier": "r21", "bingerville-salle": "r22", "bingerville-salle-2": "r23", "bingerville-bar": "r24",
    "plateau-facade": "r25", "plateau-vitrine": "r26",
    "presentoir-sauces": "r27", "presentoir-riz": "r28", "alloco": "r29", "poulet-braise": "r30",
    "facade-fast-food-ivoire": "r31", "neon": "r32", "comptoir-damier": "r33", "logo-scene": "r34",
    "salle-bois": "r35", "poisson-braise": "r37", "poulet-attieke": "r38", "assiettes-frites": "r39", "salle-rouge": "r40",
    "mako-plateau": "r41", "facade-nuit": "r42", "poulet-dabali-stand": "r43", "poulet-dabali-lancement": "r44", "sauce-mako": "r45",
    "inauguration-vitrine": "r46", "inauguration-caisse": "r47", "logo-vitrine": "r48", "livreur": "r49",
    "bingerville-facade-2": "r50", "aeroport-comptoir": "r51", "camion": "r52", "olivia": "r55", "fondateurs": "r56",
    "buffet": "r57", "riviera-feuillage": "r58", "facade-plateau-2": "r59", "anniversaire": "r60",
}

def save(im, path, width, q=78):
    im = ImageOps.exif_transpose(im).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(path, "JPEG", quality=q, optimize=True, progressive=True)

out = Path("public/media/real"); out.mkdir(parents=True, exist_ok=True)
for slug, src in REAL.items():
    save(Image.open(f"assets-src/real/{src}.img"), out / f"{slug}.jpg", 1400)

for f in Path("public/media/photos").glob("*.jpg"):
    im = Image.open(f)
    if im.width > 1200 or f.stat().st_size > 260_000:
        save(im, f, 1200, 72)
print("ok")
