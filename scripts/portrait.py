"""Portreyi yalnızca yeniden boyutlandırır; kırpma, filtre, renk düzeltme yok.
Meta veri (EXIF/konum) çıktılara yazılmaz. Büyütme yapılmaz."""
import json
import sys
from pathlib import Path

from PIL import Image

src, out = Path(sys.argv[1]), Path(sys.argv[2])
im = Image.open(src)
im.load()
w, h = im.size
widths = sorted({x for x in (400, 640, 880) if x < w} | {w})
made = []
for tw in widths:
    th = round(h * tw / w)
    img = im if tw == w else im.resize((tw, th), Image.LANCZOS)
    p = out / f"ibrahim-sutcu-{tw}.webp"
    img.convert("RGB").save(p, "WEBP", quality=86, method=6)
    made.append({"w": tw, "h": th, "file": p.name})
(out / "portrait.json").write_text(json.dumps({"width": w, "height": h, "sizes": made}, indent=2))
print("portre:", [m["file"] for m in made])
