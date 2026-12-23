"""Site görsellerini inputs/ içindeki kaynaklardan üretir: gemi, proje görselleri,
Widgeboo ekranları ve VizaExpress arayüz görüntüleri (tr/en)."""
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "inputs", ROOT / "assets/img"


def save(im, base, widths, quality=80, avif=False):
    base.parent.mkdir(parents=True, exist_ok=True)
    for w in widths:
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if w != im.width else im
        if w > im.width:
            r = r.filter(ImageFilter.UnsharpMask(1.2, 60, 2))
        r.save(f"{base}-{w}.webp", "WEBP", quality=quality, method=6)
        if avif:
            r.save(f"{base}-{w}.avif", "AVIF", quality=58, speed=4)


ship = Image.open(SRC / "gemi.png").convert("RGB")
save(ship, OUT / "ship/wide", (1200, 1672), avif=True)
save(ship.crop((620, 0, 1672, 941)), OUT / "ship/tall", (640, 1052), avif=True)

sheet = Image.open(SRC / "projeler.png").convert("RGB")
for name, (x, y) in {"sleeptales-ai": (0, 0), "app-factory": (768, 0), "sentinel": (0, 512), "sutcy": (768, 512)}.items():
    save(sheet.crop((x + 4, y + 4, x + 764, y + 508)), OUT / f"projects/{name}", (760, 1140))

phones = Image.open(SRC / "widgeboo.png").convert("RGB")
for i, x in enumerate((6, 517, 1033), 1):
    save(phones.crop((x, 5, x + 497, 1018)), OUT / f"widgeboo/{i}", (320, 497), 84)

for lang in ("tr", "en"):
    for name, widths in {"next": (800, 1200, 1800), "case": (800, 1200, 1800), "mobile": (390, 780)}.items():
        save(Image.open(SRC / f"vizaexpress/{lang}-{name}.png").convert("RGB"), OUT / f"vizaexpress/{lang}-{name}", widths, 84)
    n = Image.open(SRC / f"vizaexpress/{lang}-notes.png").convert("RGB")
    save(n.crop((58, 58, n.width - 58, n.height - 58)), OUT / f"vizaexpress/{lang}-notes", (720, 1444), 86)
print("görseller hazır")
