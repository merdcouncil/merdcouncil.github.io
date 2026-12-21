from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps, ImageFilter


ROOT = Path(__file__).resolve().parent
DETAILS = ROOT / "DETAILS"
NEWS = ROOT / "news"
NEWSPAPERS = NEWS / "newspapers"
PROGRAM_PHOTOS = NEWS / "program-photos"

# Newspaper/article clippings and article-style programme coverage.
NEWSPAPER_NUMBERS = {
    "0054", "0057", "0058", "0063", "0069", "0078", "0087", "0088",
    "0095", "0143"
}

NEWSPAPER_20261219_NUMBERS = {
    "0003", "0005", "0006", "0008", "0009", "0011", "0013", "0015",
    "0019", "0020", "0021", "0022", "0023", "0024", "0025", "0026"
}

# Important event/program photographs from the client-supplied WhatsApp archive.
PROGRAM_NUMBERS = {
    "0014", "0017", "0018", "0025", "0027", "0028", "0033", "0034",
    "0039", "0044", "0050", "0052", "0055", "0056", "0060", "0061",
    "0062", "0064", "0065", "0066", "0067", "0068", "0071", "0072",
    "0074", "0075", "0076", "0077", "0081", "0082", "0083", "0084",
    "0085", "0086", "0092", "0093", "0096", "0097", "0099", "0102",
    "0105", "0106", "0107", "0108", "0109", "0110", "0113", "0118",
    "0119", "0121", "0122", "0125", "0126", "0130", "0131", "0132",
    "0133", "0134", "0136", "0137", "0138", "0139", "0140", "0141",
    "0145", "0146", "0147", "0148", "0149", "0150", "0151", "0156",
    "0157", "0158", "0159", "0160", "0161", "0162", "0163", "0164"
}

CROP_BOXES = {
    "IMG-20261219-WA0003.jpg": (0, 170, 1220, 900),
    "IMG-20261219-WA0005.jpg": (100, 0, 720, 1080),
    "IMG-20261219-WA0006.jpg": (200, 0, 1440, 2070),
    "IMG-20261219-WA0008.jpg": (85, 290, 720, 1010),
    "IMG-20261219-WA0009.jpg": (80, 580, 1400, 1800),
    "IMG-20261219-WA0011.jpg": (120, 360, 900, 1500),
    "IMG-20261219-WA0013.jpg": (70, 430, 720, 1190),
    "IMG-20261219-WA0015.jpg": (180, 880, 1440, 2400),
    "IMG-20261219-WA0019.jpg": (35, 200, 700, 1050),
    "IMG-20261219-WA0020.jpg": (20, 140, 700, 1100),
    "IMG-20261219-WA0021.jpg": (70, 130, 700, 1280),
    "IMG-20261219-WA0022.jpg": (50, 140, 700, 1160),
    "IMG-20261219-WA0023.jpg": (40, 520, 1400, 2070),
    "IMG-20261219-WA0024.jpg": (40, 520, 1400, 1900),
    "IMG-20261219-WA0025.jpg": (120, 180, 1599, 722),
    "IMG-20261219-WA0026.jpg": (80, 400, 1400, 2350),
}


def clean_copy(source: Path, destination: Path, newspaper: bool) -> None:
    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGB")

    if source.name in CROP_BOXES:
        image = image.crop(CROP_BOXES[source.name])

    # Keep the original content intact while improving readability and detail.
    image = ImageOps.autocontrast(image, cutoff=1)
    image = ImageEnhance.Contrast(image).enhance(1.06 if newspaper else 1.03)
    image = ImageEnhance.Sharpness(image).enhance(1.22 if newspaper else 1.08)
    if newspaper:
        image = image.filter(ImageFilter.UnsharpMask(radius=1.0, percent=90, threshold=3))

    destination.parent.mkdir(parents=True, exist_ok=True)
    image.save(destination, "JPEG", quality=94, optimize=True, progressive=True)


def select_images():
    selected = []

    for number in sorted(NEWSPAPER_20261219_NUMBERS):
        source = DETAILS / f"IMG-20261219-WA{number}.jpg"
        if source.exists():
            selected.append((source, NEWSPAPERS, True))

    for number in sorted(NEWSPAPER_NUMBERS):
        source = DETAILS / f"IMG-20261210-WA{number}.jpg"
        if source.exists():
            selected.append((source, NEWSPAPERS, True))

    for number in sorted(PROGRAM_NUMBERS):
        source = DETAILS / f"IMG-20261210-WA{number}.jpg"
        if source.exists():
            selected.append((source, PROGRAM_PHOTOS, False))

    return selected


def main():
    NEWSPAPERS.mkdir(parents=True, exist_ok=True)
    PROGRAM_PHOTOS.mkdir(parents=True, exist_ok=True)

    selected = select_images()
    for source, destination_dir, newspaper in selected:
        prefix = "newspaper" if newspaper else "program"
        destination = destination_dir / f"{prefix}-{source.name}"
        clean_copy(source, destination, newspaper)

    print(f"NEWSPAPERS={sum(item[2] for item in selected)}")
    print(f"PROGRAM_PHOTOS={sum(not item[2] for item in selected)}")
    print(f"TOTAL={len(selected)}")
    print(f"OUTPUT={NEWS}")


if __name__ == "__main__":
    main()
