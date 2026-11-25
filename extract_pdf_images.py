
import io
import hashlib
from pathlib import Path

from pypdf import PdfReader, apply_configuration
from PIL import Image

Image.MAX_IMAGE_PIXELS = None

# Input and output folders
PDF_DIR = Path(r"C:\Users\Lenovo\Downloads\Original pdf")
OUT_DIR = Path(r"C:\Users\Lenovo\Downloads\Compress pdf")

# Image settings
MIN_WIDTH = 1200
MAX_SIZE = 2000
QUALITY = 80

OUT_DIR.mkdir(parents=True, exist_ok=True)

# Increase limits for large, trusted PDFs
PDF_CONFIG = {
    "image_maximum_buffer_size": 500_000_000,
    "stream_parsing_work_maximum_count": 10_000_000,
    "stream_decoding_work_maximum_length": 1_500_000_000,
}

for pdf in sorted(PDF_DIR.glob("*.pdf")):

    print(f"\nProcessing: {pdf.name}")

    try:
        with apply_configuration(**PDF_CONFIG):

            reader = PdfReader(str(pdf))

            dest = OUT_DIR / pdf.stem.replace(" ", "-").lower()
            dest.mkdir(parents=True, exist_ok=True)

            seen = set()
            count = 0

            for page_no, page in enumerate(reader.pages):

                try:
                    # Get image names first, then process individually
                    image_names = list(page.images.keys())

                    for image_name in image_names:

                        try:
                            image_file = page.images[image_name]
                            image_data = image_file.data

                            # Duplicate detection
                            image_hash = hashlib.md5(
                                image_data
                            ).hexdigest()

                            if image_hash in seen:
                                continue

                            seen.add(image_hash)

                            im = Image.open(io.BytesIO(image_data))

                            # Skip small images
                            if im.width < MIN_WIDTH:
                                continue

                            im = im.convert("RGB")

                            # Resize
                            im.thumbnail(
                                (MAX_SIZE, MAX_SIZE),
                                Image.LANCZOS
                            )

                            count += 1

                            output_file = (
                                dest /
                                f"page{page_no + 1:02d}-{count:02d}.jpg"
                            )

                            # Compress
                            im.save(
                                output_file,
                                "JPEG",
                                quality=QUALITY,
                                optimize=True,
                                progressive=True
                            )

                            print(f"  Saved: {output_file.name}")

                            im.close()

                        except Exception as e:
                            print(
                                f"  Skipped image {image_name}: {e}"
                            )

                except Exception as e:
                    print(f"  Skipped page {page_no + 1}: {e}")

        print(f"{pdf.name} -> {count} images extracted")

    except Exception as e:
        print(f"Error processing {pdf.name}: {e}")

print("\nAll PDFs processed!")
