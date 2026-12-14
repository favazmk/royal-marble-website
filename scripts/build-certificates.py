"""Certificate scans -> web images and light PDFs under public/certificates/.

    python -I scripts/build-certificates.py

Masters (committed) live in assets/certificates/: one straightened 200 dpi JPEG
per certificate, rendered from the client's scanned PDFs (13-27 MB each, too
heavy to serve). For every master this writes:

    public/certificates/<slug>.webp      1400px long edge, for the viewer
    public/certificates/<slug>-sm.webp    640px long edge, for the cards
    public/certificates/<slug>.pdf        A4 at 150 dpi, for download

The list of certificates shown on the site lives in content/data.ts (CERTIFICATES).
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets' / 'certificates'
OUT = ROOT / 'public' / 'certificates'


def fit(im: Image.Image, long_edge: int) -> Image.Image:
    scale = long_edge / max(im.size)
    if scale >= 1:
        return im.copy()
    return im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for src in sorted(SRC.glob('*.jpg')):
        slug = src.stem
        im = Image.open(src).convert('RGB')
        for suffix, edge, q in (('', 1400, 84), ('-sm', 640, 80)):
            dst = OUT / f'{slug}{suffix}.webp'
            fit(im, edge).save(dst, 'WEBP', quality=q, method=6)
            print(f'{dst.relative_to(ROOT)}  {dst.stat().st_size // 1024}KB')
        # A4 at 150 dpi is 1240 x 1754: sharp on screen and in print, a fraction of the scan's weight.
        pdf = OUT / f'{slug}.pdf'
        fit(im, 1754).save(pdf, 'PDF', resolution=150, quality=78)
        print(f'{pdf.relative_to(ROOT)}  {pdf.stat().st_size // 1024}KB')


if __name__ == '__main__':
    main()
