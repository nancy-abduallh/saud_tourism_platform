
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import shutil

ROOT = Path(__file__).resolve().parents[1]

SPLASH_DIR = (
    ROOT
    / "client"
    / "ios"
    / "App"
    / "App"
    / "Assets.xcassets"
    / "Splash.imageset"
)

BACKUP_DIR = ROOT / "backups" / "ios-splash-original"

BACKGROUND = (6, 13, 31, 255)
LOGO_SCALE = 0.68

FILES = [
    "Default@1x~universal~anyany.png",
    "Default@2x~universal~anyany.png",
    "Default@3x~universal~anyany.png",
    "Default@1x~universal~anyany-dark.png",
    "Default@2x~universal~anyany-dark.png",
    "Default@3x~universal~anyany-dark.png",
]

BACKUP_DIR.mkdir(parents=True, exist_ok=True)

for filename in FILES:
    source = SPLASH_DIR / filename

    if not source.exists():
        raise FileNotFoundError(source)

    # Preserve original images before modifying them.
    backup = BACKUP_DIR / filename

    if not backup.exists():
        shutil.copy2(source, backup)

    original = Image.open(source).convert("RGBA")
    width, height = original.size

    if width != height:
        raise ValueError(
            f"{filename} must be square: {original.size}"
        )

    # Keep the circular logo and remove the outside corners.
    mask = Image.new("L", (width, height), 0)
    draw = ImageDraw.Draw(mask)

    draw.ellipse(
        (1, 1, width - 2, height - 2),
        fill=255
    )

    mask = mask.filter(ImageFilter.GaussianBlur(1))
    original.putalpha(mask)

    # Reduce the logo while preserving its proportions.
    new_size = int(min(width, height) * LOGO_SCALE)

    logo = original.resize(
        (new_size, new_size),
        Image.Resampling.LANCZOS
    )

    # Create a full-size navy background.
    canvas = Image.new(
        "RGBA",
        (width, height),
        BACKGROUND
    )

    # Center the smaller logo.
    x = (width - new_size) // 2
    y = (height - new_size) // 2

    canvas.alpha_composite(logo, (x, y))

    canvas.convert("RGB").save(
        source,
        format="PNG",
        optimize=True
    )

    print(f"Updated: {filename}")

print("\nSuccessfully updated all six iOS splash images.")
print(f"Original images backed up in: {BACKUP_DIR}")
