"""Fase 5 · Procesado de los recursos generados para Blanch.cc.

Lee la carpeta del pack (PNG/JPG/WebP tal como salen del generador) y escribe en
public/assets/ las versiones web (WebP) con el mismo nombre de inventario.

  python3 scripts/assets/process-assets.py RUTA_DEL_PACK

Tratamientos:
  opaque   → solo redimensionar y exportar.
  key      → quitar fondo blanco por relleno desde los bordes (con semillas
             configurables) + borde suavizado + limpieza del halo blanco.
  c2a      → "color a alfa" sobre blanco (tinta pura: sprites, pinceladas).
  lum      → máscara: negro = visible (alfa = 1 - luminancia).
  glow     → elemento luminoso sobre negro: alfa = luminancia (sin mix-blend-mode, más fluido).
  ink      → elemento oscuro sobre blanco: "color a alfa" (sin mix-blend-mode).
Además de cada .webp se escribe un .avif (≈50 % menos peso) para <picture>.
  atlas    → como key/c2a y además recorta cada pieza en un atlas + JSON.
  soft     → fondo blanco con niebla: alfa suave según cercanía al blanco.
  frame    → marco con exterior blanco e interior negro: ambos transparentes.
  split    → hoja de N piezas sobre negro: una imagen por pieza (screen).
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

SRC = sys.argv[1] if len(sys.argv) > 1 else "."
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "public", "assets")

# id: (carpeta, tratamiento, ancho máx, opciones)
A = {
 "h01-cielo":                ("hero", "opaque", 2400, {}),
 "h02-sol":                  ("hero", "key", 512, {}),
 "h03-nubes-oro":            ("hero", "key", 2400, {}),
 "h04-cordillera-lejana":    ("hero", "ink", 2400, {}),
 "h05-cordillera-media":     ("hero", "key", 1920, {"seeds": "top", "t": 244,
                               "erase": [(.695, 0, 1, .48)]}),        # quita el pino (choca con H09)
 "h06-valle-cercano":        ("hero", "key", 1920, {"seeds": "top", "t": 244}),
 "h07-niebla":               ("hero", "glow", 2400, {}),
 "h09-rama-cerezo":          ("hero", "key", 1280, {"holes": True, }),
 "h10-petalos-sprites":      ("hero", "atlas", 1536, {"mode": "key"}),
 "i01-estancia-shoji":       ("intro", "opaque", 1920, {}),
 "i02-sombras-shoji":        ("intro", "ink", 1920, {}),
 "i03-suzuri-pincel":        ("intro", "key", 900, {}),
 "i04-mesa-monitor":         ("intro", "opaque", 1536, {}),
 "j01-callejon":             ("proyectos", "opaque", 1920, {}),
 "k01-kitsune-piedra":       ("guardianes", "key", 760, {}),
 "k02-kitsune-neon":         ("guardianes", "glow", 640, {}),
 "p01-senda-torii":          ("filosofia", "opaque", 1920, {}),
 "p02-bambu-medio":          ("filosofia", "key", 1920, {"holes": True, "t": 240}),
 "p03-bambu-cercano":        ("filosofia", "key", 1920, {"holes": True, "t": 240}),
 "p04-niebla-bosque":        ("filosofia", "glow", 1920, {}),
 "p05-torii-frontal":        ("filosofia", "key", 1280, {"holes": True, }),
 "p06-hojas-bambu-sprites":  ("filosofia", "atlas", 1536, {"mode": "c2a"}),
 "p07-rayos-luz":            ("filosofia", "glow", 1920, {}),
 "t08-tinta-pixeles-sprites":("transicion", "atlas", 1536, {"mode": "c2a", "grid": (4, 4)}),
 "ref01-valle-amanecer":     ("transicion", "opaque", 1920, {"name": "ref01-valle"}),
 "ref02-valle-ciudad":       ("transicion", "opaque", 1920, {"name": "ref02-ciudad"}),
 "tx01-washi":               ("global", "opaque", 768, {}),
 "tx03-mascara-tinta-vertical": ("global", "lum", 512, {}),
 "tx04-pincelada":           ("global", "lum", 640, {}),
 "tx05-borde-rasgado":       ("global", "key", 1280, {"seeds": "top"}),
 "tx06-lluvia":              ("global", "glow", 640, {}),
 "tx07-washi-oscuro":        ("global", "opaque", 768, {}),
 "j02-callejon-marco":       ("proyectos", "soft", 1920, {"lo": 120, "hi": 228, "fade": 0.78}),
 "j03-vapor":                ("proyectos", "opaque", 1280, {}),
 "j04-ghostnet":             ("proyectos", "opaque", 1280, {}),
 "j05-tema-redes":           ("proyectos", "opaque", 1280, {}),
 "j06-tema-seguridad":       ("proyectos", "opaque", 1280, {}),
 "j07-tema-sistemas":        ("proyectos", "opaque", 1280, {}),
 "j08-tema-senal":           ("proyectos", "opaque", 1280, {}),
 "j09-tema-escritura":       ("proyectos", "opaque", 1672, {}),
 "j10-marco-rotulo":         ("proyectos", "frame", 768, {}),
 "c01-azotea":               ("contacto", "opaque", 1920, {}),
 "c02-parapeto":             ("contacto", "soft", 1920, {"lo": 215, "hi": 250}),
 "c03-puerto-red":           ("contacto", "key", 512, {}),
 "c04-gotas-cristal":        ("contacto", "glow", 640, {}),
}

def find(stem):
    for f in sorted(os.listdir(SRC)):
        if os.path.splitext(f)[0] == stem: return os.path.join(SRC, f)
    return None

def fit(im, w):
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    return im

def key_white(rgb, t=246, seeds="all", erase=(), holes=False, erode=0):
    h, w, _ = rgb.shape
    near = rgb.min(2) >= t
    lab, _ = ndi.label(near)
    border = set()
    if seeds in ("all", "top", "tb"): border |= set(np.unique(lab[0]))
    if seeds in ("all", "tb"): border |= set(np.unique(lab[-1]))
    if seeds == "all": border |= set(np.unique(lab[:, 0])) | set(np.unique(lab[:, -1]))
    border.discard(0)
    bg = np.isin(lab, list(border))
    if holes:  # huecos blancos encerrados (entre vigas, cables, cañas)
        lab2, _ = ndi.label(rgb.min(2) >= 248)
        sizes = ndi.sum(np.ones_like(lab2), lab2, index=np.arange(lab2.max() + 1))
        bg |= np.isin(lab2, np.nonzero(sizes >= 150)[0][1:])
    bg = ndi.binary_opening(bg, iterations=1)
    a = 1 - ndi.gaussian_filter(bg.astype(float), 1.1)
    a[bg & (ndi.distance_transform_edt(bg) > 3)] = 0
    if erode:  # quita el halo claro que deja el fondo blanco en los contornos
        a = ndi.grey_erosion(a, size=(2 * erode + 1, 2 * erode + 1))
        a = ndi.gaussian_filter(a, 0.7)
    for (x0, y0, x1, y1) in erase:
        a[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)] = 0
    # limpiar el halo blanco en el borde: des-mezclar contra blanco
    af = np.clip(a, 1e-3, 1)[..., None]
    out = np.clip((rgb - (1 - af) * 255) / af, 0, 255)
    out = np.where(a[..., None] > .98, rgb, out)
    return out, a

def c2a(rgb):
    a = (255 - rgb.min(2)) / 255.0
    a = np.clip((a - .03) / .97, 0, 1)
    af = np.clip(a, 1e-3, 1)[..., None]
    out = np.clip((rgb - (1 - af) * 255) / af, 0, 255)
    return out, a

def rgba(rgb, a):
    return Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), "RGBA")

def atlas(img_rgba, name, folder, grid=None):
    a = np.asarray(img_rgba)[..., 3] > 20
    if grid:
        cols, rows = grid; cw, ch = img_rgba.width / cols, img_rgba.height / rows; boxes = []
        for r in range(rows):
            for c in range(cols):
                x0, y0 = int(c * cw), int(r * ch); sub = a[y0:int(y0 + ch), x0:int(x0 + cw)]
                ys, xs = np.nonzero(sub)
                if len(xs): boxes.append([x0 + int(xs.min()), y0 + int(ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)])
        json.dump({"image": f"{name}.webp", "w": img_rgba.width, "h": img_rgba.height, "frames": boxes},
                  open(os.path.join(OUT, folder, f"{name}.json"), "w"))
        return len(boxes)
    lab, n = ndi.label(ndi.binary_dilation(a, iterations=6))
    boxes = []
    for sl in ndi.find_objects(lab):
        y, x = sl
        if (y.stop - y.start) * (x.stop - x.start) < 900: continue
        boxes.append([x.start, y.start, x.stop - x.start, y.stop - y.start])
    boxes.sort(key=lambda b: (round(b[1] / 120), b[0]))
    json.dump({"image": f"{name}.webp", "w": img_rgba.width, "h": img_rgba.height, "frames": boxes},
              open(os.path.join(OUT, folder, f"{name}.json"), "w"))
    return len(boxes)

report = []
for stem, (folder, mode, maxw, o) in A.items():
    p = find(stem)
    if not p: report.append((stem, "FALTA")); continue
    os.makedirs(os.path.join(OUT, folder), exist_ok=True)
    im = fit(Image.open(p).convert("RGB"), maxw)
    rgb = np.asarray(im).astype(float)
    dst = os.path.join(OUT, folder, o.get("name", stem) + ".webp")
    if mode == "opaque":
        im.save(dst, "WEBP", quality=80, method=6)
    elif mode == "glow":
        a = rgb.max(2) / 255.0
        a = np.clip((a - .02) / .98, 0, 1)
        af = np.clip(a, 1e-3, 1)[..., None]
        rgba(np.clip(rgb / af, 0, 255), a).save(dst, "WEBP", quality=82, method=6)
    elif mode == "ink":
        out, a = c2a(rgb)
        rgba(out, a).save(dst, "WEBP", quality=82, method=6)
    elif mode == "key":
        out, a = key_white(rgb, o.get("t", 246), o.get("seeds", "all"), o.get("erase", ()), o.get("holes", False), o.get("erode", 0))
        rgba(out, a).save(dst, "WEBP", quality=84, method=6)
    elif mode == "lum":
        lum = rgb @ [.299, .587, .114] / 255
        a = 1 - lum
        if stem.startswith("tx03"):
            a = np.clip((a - .08) / .8, 0, 1)
        g = Image.fromarray(np.uint8(np.zeros_like(lum)), "L")
        m = Image.merge("RGBA", [g, g, g, Image.fromarray(np.uint8(a * 255))])
        m.save(dst, "WEBP", quality=80, method=6)  # máscara: solo cuenta el alfa
    elif mode == "soft":
        lo, hi = o.get("lo", 205), o.get("hi", 248)
        m = rgb.min(2)
        a = np.clip((hi - m) / (hi - lo), 0, 1)
        if "fade" in o:  # fundido inferior (p. ej. niebla y calle del marco del callejón)
            ys = np.arange(a.shape[0])[:, None] / a.shape[0]
            a = a * np.clip((o["fade"] - ys) / 0.2, 0, 1)
        out, _ = key_white(rgb, hi, "all")  # des-mezcla del borde
        af = np.clip(a, 1e-3, 1)[..., None]
        out = np.clip((rgb - (1 - af) * 255) / af, 0, 255)
        rgba(out, a).save(dst, "WEBP", quality=82, method=6)
    elif mode == "frame":
        out, a = key_white(rgb, 240, "all")
        h, w = a.shape
        dark = rgb.max(2) <= 14
        lab, _ = ndi.label(dark)
        c = lab[h // 2, w // 2]
        if c: a[ndi.binary_dilation(lab == c, iterations=2)] = 0
        # recorte al contorno exterior del marco (sin margen transparente) para usarlo como border-image
        rows = np.nonzero(a[:, w // 2] > .5)[0]; cols = np.nonzero(a[h // 2] > .5)[0]
        img = rgba(out, a).crop((int(cols.min()), int(rows.min()), int(cols.max()) + 1, int(rows.max()) + 1))
        img.save(dst, "WEBP", quality=88, method=6)
    elif mode == "split":
        n = o["n"]; lum = rgb.max(2) > 30
        cols = np.nonzero(lum.any(0))[0]
        gaps = np.split(cols, np.where(np.diff(cols) > 20)[0] + 1)[:n]
        for i, g in enumerate(gaps, 1):
            ys = np.nonzero(lum[:, g[0]:g[-1] + 1].any(1))[0]
            piece = im.crop((max(0, g[0] - 12), max(0, ys[0] - 12), min(im.width, g[-1] + 13), min(im.height, ys[-1] + 13)))
            piece.save(dst.replace(".webp", f"-{i}.webp").replace("-sprites", ""), "WEBP", quality=82, method=6)
        dst = dst.replace(".webp", "-1.webp").replace("-sprites", "")
    elif mode == "atlas":
        out, a = (key_white(rgb) if o["mode"] == "key" else c2a(rgb))
        img = rgba(out, a); img.save(dst, "WEBP", quality=84, method=6)
        report.append((stem, f"atlas {atlas(img, stem, folder, o.get('grid'))} piezas"))
    if dst.endswith(".webp") and mode not in ("atlas",):
        Image.open(dst).save(dst[:-5] + ".avif", "AVIF", quality=50, speed=6)
    kb = os.path.getsize(dst) // 1024
    report.append((stem, f"{mode} → {os.path.relpath(dst, OUT)} ({im.width}×{im.height}, {kb} KB)"))

for r in report: print(f"{r[0]:32s} {r[1]}")
