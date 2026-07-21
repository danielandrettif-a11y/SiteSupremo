from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
RESAMPLE = Image.Resampling.LANCZOS


def normalized(path: Path) -> Image.Image:
    with Image.open(path) as source:
        return ImageOps.exif_transpose(source).convert("RGB")


def resized(image: Image.Image, width: int) -> Image.Image:
    if image.width == width:
        return image.copy()
    height = round(image.height * width / image.width)
    return image.resize((width, height), RESAMPLE)


def save_webp(image: Image.Image, destination: Path, quality: int = 80) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    image.save(destination, "WEBP", quality=quality, method=6)


hero = normalized(ASSETS / "hero-supremo-exato.png")
for width in (960, 1586):
    save_webp(resized(hero, width), ASSETS / f"hero-supremo-{width}.webp", quality=82)

# Recorte do logotipo que já faz parte da arte original.
logo = hero.crop((42, 3, 261, 222)).resize((300, 300), RESAMPLE)
save_webp(logo, ASSETS / "logo-supremo.webp", quality=90)

menu_source = ASSETS / "menu" / "complete"
for source_path in sorted(menu_source.glob("*.jpg")):
    image = normalized(source_path)
    for width in (480, 960):
        target_width = min(width, image.width)
        destination = ASSETS / "menu" / "webp" / str(width) / f"{source_path.stem}.webp"
        save_webp(resized(image, target_width), destination, quality=80)

menu_hires_source = ASSETS / "menu" / "hires"
for source_path in sorted(menu_hires_source.glob("*.jpg")):
    image = normalized(source_path)
    for width in (480, 960):
        destination = ASSETS / "menu" / "webp" / str(width) / f"{source_path.stem}.webp"
        save_webp(resized(image, width), destination, quality=80)

instagram_source = ASSETS / "instagram"
for source_path in sorted(instagram_source.glob("*.jpg")):
    image = normalized(source_path)
    save_webp(image, instagram_source / "webp" / f"{source_path.stem}.webp", quality=82)

generated = list(ASSETS.rglob("*.webp"))
total_bytes = sum(path.stat().st_size for path in generated)
print(f"generated={len(generated)} webp_mb={total_bytes / 1024 / 1024:.2f}")
