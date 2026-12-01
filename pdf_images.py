"""
pdf_images.py - export the pictures from big PDFs at full quality.

Install once:   pip install pymupdf pillow

Run:
  python pdf_images.py
      then paste a PDF path (or a folder path) when asked, one at a time.
      In Windows: right-click the PDF -> "Copy as path" -> paste here.

  python pdf_images.py "C:\\path\\brochure.pdf" "C:\\path\\folder-of-pdfs"
      does everything in one go.

For brochure.pdf you get a folder next to it called brochure_images
(and brochure_images\\pages if you export whole pages).
"""
import sys
from pathlib import Path

from PIL import Image, ImageStat

try:
    import pymupdf as fitz  # newer name
except ImportError:  # older installs
    import fitz

Image.MAX_IMAGE_PIXELS = None

MIN_SIDE = 600        # skip logos and icons smaller than this (pixels)
MAX_SIDE = 2400       # longest side of each exported picture
MAX_PAGE_SIDE = 3000  # longest side of an exported whole page
QUALITY = 85          # JPEG quality
RENDER_DPI = 200      # used when a picture has to be "photographed" from the page
PAGE_DPI = 150


def clean_path(text):
    return text.strip().strip('"').strip("'")


def is_blank(im):
    """True for all-black / all-white / flat-colour images (failed extractions)."""
    small = im.convert("L").resize((48, 48))
    return ImageStat.Stat(small).stddev[0] < 8


def to_pil(pix):
    if pix.colorspace is None or pix.colorspace.n != 3:
        pix = fitz.Pixmap(fitz.csRGB, pix)  # CMYK / grey -> RGB
    mode = "RGBA" if pix.alpha else "RGB"
    im = Image.frombytes(mode, (pix.width, pix.height), pix.samples)
    if mode == "RGBA":
        bg = Image.new("RGB", im.size, "white")
        bg.paste(im, mask=im.getchannel("A"))
        im = bg
    return im


def embedded_image(doc, xref, smask):
    """The original picture, with its separate transparency layer applied."""
    pix = fitz.Pixmap(doc, xref)
    if pix.colorspace is None or pix.colorspace.n != 3:
        pix = fitz.Pixmap(fitz.csRGB, pix)
    if smask:
        mask = fitz.Pixmap(doc, smask)
        if (mask.width, mask.height) == (pix.width, pix.height) and not pix.alpha:
            pix = fitz.Pixmap(pix, mask)
    return to_pil(pix)


def rendered_image(page, xref):
    """Fallback: render the area where the picture sits, exactly as the PDF shows it."""
    rects = page.get_image_rects(xref)
    if not rects:
        return None
    r = max(rects, key=lambda x: x.width * x.height)
    if r.width < 60 or r.height < 60:
        return None
    return to_pil(page.get_pixmap(clip=r, dpi=RENDER_DPI, alpha=False))


def save(im, path, max_side):
    im = im.convert("RGB")
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    im.save(path, "JPEG", quality=QUALITY, optimize=True, progressive=True)


def process(pdf_path, mode):
    out = pdf_path.parent / f"{pdf_path.stem}_images"
    out.mkdir(exist_ok=True)
    doc = fitz.open(pdf_path)
    print(f"\n{pdf_path.name}: {len(doc)} pages")
    saved = 0

    if mode in ("pictures", "both"):
        seen = set()
        for pno in range(len(doc)):
            page = doc[pno]
            for item in page.get_images(full=True):
                xref, smask = item[0], item[1]
                if xref in seen:
                    continue
                seen.add(xref)
                try:
                    im = embedded_image(doc, xref, smask)
                except Exception:
                    im = None
                if im is None or is_blank(im):
                    try:
                        im = rendered_image(page, xref)
                    except Exception:
                        im = None
                if im is None or is_blank(im) or max(im.size) < MIN_SIDE:
                    continue
                saved += 1
                save(im, out / f"page{pno + 1:02d}_{saved:02d}.jpg", MAX_SIDE)
        print(f"  pictures saved: {saved}")

    if mode in ("pages", "both"):
        pages_dir = out / "pages"
        pages_dir.mkdir(exist_ok=True)
        for pno in range(len(doc)):
            pix = doc[pno].get_pixmap(dpi=PAGE_DPI, alpha=False)
            save(to_pil(pix), pages_dir / f"page{pno + 1:02d}.jpg", MAX_PAGE_SIDE)
        print(f"  pages saved: {len(doc)}")

    doc.close()
    print(f"  -> {out}")


def expand(target):
    p = Path(clean_path(target))
    if p.is_dir():
        return sorted(p.glob("*.pdf"))
    if p.is_file() and p.suffix.lower() == ".pdf":
        return [p]
    print(f"  Not a PDF or folder: {p}")
    return []


def ask_mode():
    print("What do you want to export?")
    print("  1 = the pictures inside the PDF (best quality, default)")
    print("  2 = whole pages as images")
    print("  3 = both")
    choice = input("Choose 1, 2 or 3 [1]: ").strip() or "1"
    return {"1": "pictures", "2": "pages", "3": "both"}.get(choice, "pictures")


def main():
    args = sys.argv[1:]
    if args:
        for target in args:
            for pdf in expand(target):
                process(pdf, "pictures")
        return
    mode = ask_mode()
    while True:
        text = input("\nPaste a PDF path or a folder path (press Enter to finish): ")
        if not text.strip():
            break
        for pdf in expand(text):
            process(pdf, mode)
    print("Done.")


if __name__ == "__main__":
    main()