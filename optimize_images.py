import sys
from pathlib import Path
from PIL import Image

Image.MAX_IMAGE_PIXELS = None  # allow huge TIFFs
SRC, DST = Path(r"C:\Users\Lenovo\Downloads\New Images"), Path(r"C:\Users\Lenovo\Downloads\New Images Compress")
MAX_SIZE, QUALITY = 2000, 80
EXT = {".jpg", ".jpeg", ".png", ".tif", ".tiff"}
DST.mkdir(parents=True, exist_ok=True)

for f in sorted(SRC.rglob("*")):
    if f.suffix.lower() not in EXT:
        continue
    try:
        with Image.open(f) as im:
            if im.format == "JPEG":
                im.draft("RGB", (MAX_SIZE * 2, MAX_SIZE * 2))  # faster for big JPEGs
            im = im.convert("RGB")
            im.thumbnail((MAX_SIZE, MAX_SIZE), Image.LANCZOS)
            out = DST / (f.stem.replace(" ", "-").lower() + ".jpg")
            im.save(out, "JPEG", quality=QUALITY, optimize=True, progressive=True)
            print(f.name, "->", out.name, out.stat().st_size // 1024, "KB")
    except Exception as e:
        print("SKIPPED", f.name, e)