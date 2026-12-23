"""Film karesinden 16:9 WebP boyutları üretir (960/1280/1920)."""
import sys

from PIL import Image

src, base = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
for tw in (960, 1280, 1920):
    th = round(im.height * tw / im.width)
    img = im if tw == im.width else im.resize((tw, th), Image.LANCZOS)
    img.save(f"{base}-{tw}.webp", "WEBP", quality=82, method=6)
print("kare:", base)
