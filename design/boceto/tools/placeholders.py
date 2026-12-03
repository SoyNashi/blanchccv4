"""Placeholders del boceto de Blanch.cc.

Genera imágenes provisionales con los MISMOS nombres (stem) que el inventario de
BLANCH_ASSET_GENERATION.md, para que en la Fase 5 baste con sustituir archivos.
Las capas del valle (H) y de la ciudad (T) comparten la función de cresta, así
que ya se comportan como placas gemelas.

Uso:  python3 design/boceto/tools/placeholders.py
"""
import math, random, os
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np

OUT = os.path.join(os.path.dirname(__file__), "..", "assets")
W, H = 2520, 1080          # placa 21:9 (mitad de la resolución final)
WASHI = (220, 214, 198); SUMI = (14, 14, 16); SHU = (208, 50, 30)
AI = (27, 37, 64); KIN = (181, 139, 58)

def save(img, rel, q=82):
    p = os.path.join(OUT, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    img.save(p, "WEBP", quality=q, method=6); print("·", rel)

def mix(a, b, t): return tuple(int(a[i] * (1 - t) + b[i] * t) for i in range(3))

def ridge(seed, base, amp, w=W):
    r = random.Random(seed); ph = [r.random() * 6.28 for _ in range(5)]
    ys = []
    for x in range(w):
        u = x / w
        y = (math.sin(u * 3.1 + ph[0]) * .5 + math.sin(u * 7.3 + ph[1]) * .28
             + math.sin(u * 15.7 + ph[2]) * .14 + math.sin(u * 37 + ph[3]) * .06)
        ys.append(int((base - amp * y) * H))
    return ys

R_FAR, R_MID, R_NEAR = ridge(1, .48, .05), ridge(2, .55, .045), ridge(3, .63, .03)

def grain(img, s=10, seed=0):
    a = np.asarray(img).astype(np.int16)
    n = np.random.default_rng(seed).integers(-s, s + 1, a.shape[:2])[..., None]
    a[..., :3] = np.clip(a[..., :3] + n, 0, 255)
    return Image.fromarray(a.astype(np.uint8), img.mode)

def range_layer(ys, tone, fade_to, seed):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0)); px = img.load()
    col = mix(WASHI, SUMI, tone)
    for x in range(W):
        top = ys[x]
        for y in range(max(top, 0), H):
            a = 255 if fade_to is None else int(255 * max(0, min(1, 1 - (y - top) / max(1, fade_to * H - top))))
            if a: px[x, y] = (*col, a)
    img = img.filter(ImageFilter.GaussianBlur(1.2))
    return grain(img, 12, seed)

def torii(w, h, mat="ink"):
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    post = SHU if mat == "ink" else (118, 116, 112)
    top = SUMI if mat == "ink" else (92, 90, 88)
    pw = int(w * .075)
    for cx in (w * .24, w * .76):
        d.rectangle([cx - pw / 2, h * .12, cx + pw / 2, h], fill=post)
    d.rectangle([w * .12, h * .25, w * .88, h * .30], fill=post)            # nuki
    d.polygon([(0, h * .03), (w * .1, h * .09), (w * .9, h * .09), (w, h * .03),
               (w * .97, h * .12), (w * .03, h * .12)], fill=top)          # kasagi
    d.rectangle([w * .07, h * .13, w * .93, h * .17], fill=post)            # shimaki
    d.rectangle([w * .46, h * .17, w * .54, h * .25], fill=top)             # gakuzuka
    if mat == "concrete":
        d.rectangle([w * .07, h * .165, w * .93, h * .175], fill=SHU)       # tira LED
    return grain(img, 14)

def on_black_bands(bands, tint=(255, 255, 255), seed=0, w=W, h=H, blur=40):
    img = Image.new("RGB", (w, h), (0, 0, 0)); d = ImageDraw.Draw(img); r = random.Random(seed)
    for (cy, th, dens) in bands:
        for _ in range(40):
            x = r.uniform(-.1, 1.1) * w; y = (cy + r.uniform(-th, th)) * h
            rw = r.uniform(.15, .4) * w; rh = r.uniform(.01, .03) * h
            c = tuple(int(t * dens * r.uniform(.4, 1)) for t in tint)
            d.ellipse([x - rw, y - rh, x + rw, y + rh], fill=c)
    return img.filter(ImageFilter.GaussianBlur(blur))

# ---------- TX ----------
def tx01():
    a = np.random.default_rng(4).normal(0, 1, (512, 512))
    img = Image.fromarray(np.uint8(np.clip(128 + a * 18, 0, 255))).filter(ImageFilter.GaussianBlur(.7))
    base = Image.new("RGB", (512, 512), WASHI)
    fib = Image.new("L", (512, 512), 0); d = ImageDraw.Draw(fib); r = random.Random(5)
    for _ in range(260):
        x, y = r.uniform(0, 512), r.uniform(0, 512); L = r.uniform(20, 90); t = r.uniform(0, 6.28)
        d.line([x, y, x + math.cos(t) * L, y + math.sin(t) * L], fill=r.randint(15, 40), width=1)
    out = ImageChops.add(ImageChops.multiply(base, Image.merge("RGB", [img] * 3).point(lambda v: 200 + v // 4)),
                         Image.merge("RGB", [fib] * 3))
    save(out, "global/tx01-washi.webp")

def tx03():
    # máscara con ALFA (opaco = visible). Abajo opaco, arriba transparente, frente de tinta irregular.
    w, h = 1024, 2048; ys = np.arange(h)[:, None] / h
    rng = np.random.default_rng(7)
    edge = .5 + .05 * np.sin(np.linspace(0, 19, w)) + .03 * np.sin(np.linspace(0, 53, w) + 1)
    n = Image.fromarray(np.uint8(rng.integers(0, 255, (h // 16, w // 16)))).resize((w, h), Image.BICUBIC)
    n = np.asarray(n.filter(ImageFilter.GaussianBlur(6))) / 255 - .5
    a = np.clip((ys - edge[None, :] + n * .12) * 14 + .5, 0, 1)
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0)); img.putalpha(Image.fromarray(np.uint8(a * 255)))
    img.save(os.path.join(OUT, "global/tx03-mascara-tinta-vertical.png")); print("· global/tx03-mascara-tinta-vertical.png")

# ---------- H ----------
def h01():
    h = int(W / 1.7778); img = Image.new("RGB", (W, h)); d = ImageDraw.Draw(img)
    for y in range(h):
        d.line([0, y, W, y], fill=mix((205, 200, 186), (236, 230, 216), y / h))
    glow = Image.new("L", (W, h), 0); ImageDraw.Draw(glow).ellipse([W * .5, h * .35, W * .8, h * .75], fill=90)
    img = Image.composite(Image.new("RGB", (W, h), (246, 236, 220)), img, glow.filter(ImageFilter.GaussianBlur(160)))
    save(grain(img, 6), "hero/h01-cielo.webp")

def h02():
    s = 600; img = Image.new("RGBA", (s, s), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    d.ellipse([18, 18, s - 18, s - 18], fill=(*SHU, 255))
    save(grain(img.filter(ImageFilter.GaussianBlur(1.5)), 10), "hero/h02-sol.webp", 90)

def h03():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    for (x, y, l) in [(.06, .12, .22), (.16, .19, .3), (.03, .26, .16)]:
        d.rounded_rectangle([x * W, y * H, (x + l) * W, y * H + 34], 17, fill=(*KIN, 210))
    save(grain(img, 18), "hero/h03-nubes-oro.webp")

def h06():
    img = range_layer(R_NEAR, .72, None, 3); d = ImageDraw.Draw(img)
    pts = []
    for i in range(41):
        t = i / 40; y = H - t * (H - .6 * H)
        x = W * (.5 + .05 * t) + math.sin(t * 5) * W * .08 * (1 - t)
        half = (W * .14) * (1 - t) ** 1.4 + 3
        pts.append((x, y, half))
    poly = [(x - hw, y) for x, y, hw in pts] + [(x + hw, y) for x, y, hw in reversed(pts)]
    d.polygon(poly, fill=(*mix(WASHI, SUMI, .12), 255))
    for i in range(70):
        t = random.random(); x, y, hw = pts[int(t * 40)]
        d.line([x - hw * .8, y, x + hw * .4, y], fill=(*mix(WASHI, SUMI, .35), 160), width=2)
    d.line([W * .64 - 6, H * .66, W * .64 + 6, H * .66], fill=(*SHU, 140), width=3)
    save(img, "hero/h06-valle-cercano.webp")

def h09():
    w, h = 1500, 1000; img = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    r = random.Random(9)
    def br(x, y, ang, L, wd, depth):
        if depth == 0 or wd < 2: return
        x2, y2 = x + math.cos(ang) * L, y + math.sin(ang) * L
        d.line([x, y, x2, y2], fill=(*SUMI, 255), width=int(wd))
        for _ in range(2):
            br(x2, y2, ang + r.uniform(-.6, .6), L * .7, wd * .62, depth - 1)
        if depth <= 2:
            for _ in range(2):
                bx, by = x2 + r.uniform(-30, 30), y2 + r.uniform(-30, 30)
                d.ellipse([bx - 13, by - 13, bx + 13, by + 13], fill=(241, 226, 224, 255))
                d.ellipse([bx - 3, by - 3, bx + 3, by + 3], fill=(*SHU, 255))
    br(w + 20, -10, math.radians(155), 330, 46, 6)
    save(img, "hero/h09-rama-cerezo.webp")

# ---------- T ----------
def t01():
    h = int(W / 1.7778); img = Image.new("RGB", (W, h)); d = ImageDraw.Draw(img)
    for y in range(h): d.line([0, y, W, y], fill=mix(SUMI, AI, (y / h) ** .8))
    glow = Image.new("L", (W, h), 0); ImageDraw.Draw(glow).ellipse([W * .45, h * .55, W * .9, h * 1.0], fill=120)
    img = Image.composite(Image.new("RGB", (W, h), (96, 34, 34)), img, glow.filter(ImageFilter.GaussianBlur(180)))
    save(grain(img, 6), "transicion/t01-cielo-noche.webp")

def t02():
    s = 600; img = Image.new("RGB", (s, s), (0, 0, 0)); d = ImageDraw.Draw(img); c = s / 2
    for y in range(0, s, 9):
        for x in range(0, s, 9):
            if (x - c) ** 2 + (y - c) ** 2 < (c - 20) ** 2:
                k = .75 + .25 * random.random(); d.rectangle([x, y, x + 6, y + 6], fill=tuple(int(v * k) for v in SHU))
    glow = img.filter(ImageFilter.GaussianBlur(14))
    save(ImageChops.add(img, glow), "transicion/t02-disco-led.webp", 88)

def skyline(ys, tone, lights, seed, tower=None, fade=None):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(img); r = random.Random(seed)
    col = mix(AI, SUMI, tone); x = 0
    while x < W:
        bw = r.randint(18, 70); top = min(ys[min(W - 1, x + i)] for i in range(bw)) + r.randint(-14, 22)
        d.rectangle([x, top, x + bw, H], fill=(*col, 255))
        for _ in range(int(bw * (H - top) / 900 * lights)):
            wx, wy = r.randint(x + 2, x + bw - 3), r.randint(top + 4, H - 1)
            c = r.choice([(240, 200, 150), (200, 220, 230), (240, 120, 90)])
            d.point((wx, wy), fill=(*c, r.randint(90, 220)))
        if r.random() < .06: d.rectangle([x + bw // 2 - 2, top - 4, x + bw // 2 + 2, top], fill=(*SHU, 255))
        x += bw + r.randint(0, 3)
    if tower:
        tx = int(tower * W); top = ys[tx] - 190
        d.rectangle([tx - 7, top, tx + 7, H], fill=(*col, 255))
        for i in range(5):
            yy = top + 30 + i * 34; d.rectangle([tx - 30 + i * 3, yy, tx + 30 - i * 3, yy + 6], fill=(*col, 255))
        d.ellipse([tx - 4, top - 10, tx + 4, top - 2], fill=(*SHU, 255))
    if fade:
        a = np.asarray(img).copy(); yy = np.arange(H)[:, None]
        k = np.clip((fade * H - yy) / (fade * H * .25), 0, 1); a[..., 3] = (a[..., 3] * k).astype(np.uint8)
        img = Image.fromarray(a, "RGBA")
    return grain(img, 8, seed)

def t05():
    img = skyline(R_NEAR, .55, 2.2, 15)
    d = ImageDraw.Draw(img)
    pts = []
    for i in range(41):
        t = i / 40; y = H - t * (H - .62 * H)
        x = W * (.5 + .05 * t) + math.sin(t * 5) * W * .08 * (1 - t); hw = (W * .14) * (1 - t) ** 1.4 + 3
        pts.append((x, y, hw))
    poly = [(x - hw, y) for x, y, hw in pts] + [(x + hw, y) for x, y, hw in reversed(pts)]
    d.polygon(poly, fill=(8, 10, 18, 255))
    for x, y, hw in pts[::2]:
        d.line([x - hw * .5, y, x + hw * .3, y], fill=(*SHU, 90), width=2)
    hw_pts = [(x + hw * 1.15, y - 40 * (1 - y / H)) for x, y, hw in pts]
    d.line(hw_pts, fill=(60, 66, 84, 255), width=10)
    save(img, "transicion/t05-ciudad-cercana.webp")

def t07():
    w, h = 1500, 1000; img = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    for i in range(7):
        y0 = -20 + i * 26; sag = 160 + i * 40
        pts = [(w + 40 - t * (900 + i * 60), y0 + math.sin(t * math.pi) * sag) for t in np.linspace(0, 1, 60)]
        d.line(pts, fill=(*SUMI, 255), width=6 - i // 2)
    d.rectangle([w - 140, 0, w - 120, 520], fill=(*SUMI, 255))
    d.rectangle([w - 250, 220, w - 170, 460], fill=(20, 20, 24, 255), outline=(*SHU, 255), width=3)
    save(img, "transicion/t07-cables-primer-plano.webp")

# ---------- I ----------
def i04():
    w, h = 1200, 1500; img = Image.new("RGB", (w, h), (196, 186, 164)); d = ImageDraw.Draw(img)
    for y in range(0, h, 14): d.line([0, y, w, y], fill=(186, 176, 152), width=2)
    d.polygon([(w * .3, h * .45), (w * .98, h * .40), (w * 1.0, h * .78), (w * .25, h * .86)], fill=(166, 140, 104))
    d.rectangle([w * .55, h * .18, w * .9, h * .44], fill=(22, 22, 26)); d.rectangle([w * .7, h * .44, w * .74, h * .5], fill=(40, 40, 44))
    d.polygon([(w * .42, h * .6), (w * .78, h * .57), (w * .8, h * .66), (w * .43, h * .69)], fill=(126, 126, 124))
    d.ellipse([w * .3, h * .66, w * .42, h * .74], fill=(30, 30, 34))
    save(grain(img.filter(ImageFilter.GaussianBlur(1)), 9), "intro/i04-mesa-monitor.webp")

def i05():
    w, h = 720, 1280; img = Image.new("RGB", (w, h), (178, 170, 140)); d = ImageDraw.Draw(img)
    for x in range(0, w, 6): d.line([x, 0, x, h], fill=(166, 158, 128), width=2)
    for y in range(0, h, 160): d.line([0, y, w, y], fill=(140, 132, 104), width=3)
    pts = [(w / 2 + math.sin(t * math.pi * 2) * w * .16, t * h) for t in np.linspace(0, 1, 120)]
    d.line(pts, fill=(120, 26, 18), width=24); d.line(pts, fill=SHU, width=18)
    d.line([(x - 4, y) for x, y in pts], fill=(236, 120, 100), width=3)
    save(grain(img, 8), "intro/i05-cable-tatami.webp")

# ---------- P ----------
def p01():
    w, h = 1920, 1080; img = Image.new("RGB", (w, h), (226, 221, 207)); d = ImageDraw.Draw(img)
    vx, vy = w * .5, h * .52
    d.polygon([(vx - 6, vy), (vx + 6, vy), (w * .72, h), (w * .28, h)], fill=(196, 190, 176))
    for k in range(11, -1, -1):
        s = .72 ** k; tw, th = 900 * s, 990 * s
        base = vy + (h - vy) * s * .9
        t = torii(max(8, int(tw)), max(8, int(th)))
        fog = 1 - .9 ** (k * 1.6)
        t.putalpha(t.split()[3].point(lambda v, f=fog: int(v * (1 - f * .92))))
        img.paste(t, (int(vx - tw / 2), int(base - th)), t)
    for side in (-1, 1):
        for k in range(14):
            x = vx + side * (w * .18 + k * 40 + random.random() * 30)
            d.line([x, 0, x, h], fill=mix((226, 221, 207), SUMI, .18 + k * .01), width=6)
    save(grain(img.filter(ImageFilter.GaussianBlur(1.6)), 7), "filosofia/p01-senda-torii.webp")

def bamboo(path, tone, xs, wd):
    w, h = 1920, 1080; img = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    col = mix(WASHI, SUMI, tone)
    for x in xs:
        x *= w; d.rectangle([x - wd / 2, 0, x + wd / 2, h], fill=(*col, 255))
        for y in range(random.randint(0, 150), h, random.randint(170, 260)):
            d.rectangle([x - wd / 2 - 2, y, x + wd / 2 + 2, y + 6], fill=(*mix(col, SUMI, .4), 255))
            for s in (-1, 1):
                d.polygon([(x, y), (x + s * wd * 3.2, y + 18), (x + s * wd * 3.2, y + 30)], fill=(*col, 230))
    save(grain(img, 10), path)

def p04(): save(on_black_bands([(.62, .08, .9), (.78, .1, 1)], seed=4, w=1920, h=1080), "filosofia/p04-niebla-bosque.webp")

# ---------- J / C ----------
def j01():
    w, h = 1920, 1080; img = Image.new("RGB", (w, h), (10, 10, 14)); d = ImageDraw.Draw(img)
    vx, vy = w * .5, h * .5
    for side in (-1, 1):
        d.polygon([(vx + side * 30, vy - 90), (vx + side * 30, vy + 70), (vx + side * w * .55, h), (vx + side * w * .55, 0)],
                  fill=(22, 22, 30))
        for k in range(9):
            t = (k + 1) / 10; x = vx + side * (30 + t * t * w * .5); sw = 10 + t * t * 70
            d.rectangle([x - sw / 2, vy - 60 - t * t * 260, x + sw / 2, vy - 60 - t * t * 260 + sw * 2.6],
                        fill=(40, 38, 46), outline=(110, 46, 40), width=max(1, int(t * 4)))
            r = 4 + t * t * 34; ly = vy - 30 - t * t * 120
            d.ellipse([x - side * sw - r, ly - r * 1.2, x - side * sw + r, ly + r * 1.2], fill=SHU)
    d.polygon([(vx - 30, vy + 70), (vx + 30, vy + 70), (w * .95, h), (w * .05, h)], fill=(18, 18, 24))
    glow = Image.new("RGB", (w, h), (0, 0, 0)); ImageDraw.Draw(glow).ellipse([vx - 120, vy - 140, vx + 120, vy + 100], fill=SHU)
    img = ImageChops.add(img, glow.filter(ImageFilter.GaussianBlur(90)))
    lamps = img.point(lambda v: max(0, v - 120)).filter(ImageFilter.GaussianBlur(25))
    img = ImageChops.add(img, lamps)
    refl = img.crop((0, 0, w, int(vy))).transpose(Image.FLIP_TOP_BOTTOM).resize((w, int(h - vy - 70)))
    refl = refl.point(lambda v: v // 3).filter(ImageFilter.GaussianBlur(6))
    img.paste(ImageChops.lighter(img.crop((0, int(vy + 70), w, h)), refl), (0, int(vy + 70)))
    save(grain(img, 8), "proyectos/j01-callejon.webp")

def c01():
    w, h = 1920, 1080; img = Image.new("RGB", (w, h)); d = ImageDraw.Draw(img)
    for y in range(h): d.line([0, y, w, y], fill=mix(SUMI, AI, min(1, y / (h * .55))))
    r = random.Random(21); x = 0
    while x < w:
        bw = r.randint(14, 50); top = int(h * .55) - r.randint(0, 120)
        d.rectangle([x, top, x + bw, h], fill=(16, 18, 30))
        for _ in range(bw // 3): d.point((r.randint(x, x + bw), r.randint(top, h)), fill=(230, 180, 140))
        x += bw + 2
    d.rectangle([0, h * .80, w, h], fill=(30, 30, 34))
    d.rectangle([w * .08, h * .62, w * .16, h * .80], fill=(44, 44, 50))
    t = torii(60, 66); img.paste(t, (int(w * .22), int(h * .74)), t)
    save(grain(img, 7), "contacto/c01-azotea.webp")

def c03():
    s = 480; img = Image.new("RGBA", (s, s), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    d.rounded_rectangle([90, 150, 390, 420], 18, fill=(70, 72, 78, 255), outline=(120, 122, 128, 255), width=4)
    d.rectangle([200, 240, 280, 310], fill=(10, 10, 12, 255))
    d.rectangle([s / 2 - 9, 0, s / 2 + 9, 250], fill=(*SHU, 255))
    d.rectangle([205, 236, 275, 290], fill=(150, 40, 28, 255))
    d.ellipse([300, 330, 316, 346], fill=(*SHU, 255))
    save(grain(img, 8), "contacto/c03-puerto-red.webp", 90)

if __name__ == "__main__":
    tx01(); tx03()
    h01(); h02(); h03()
    save(range_layer(R_FAR, .14, .66, 1), "hero/h04-cordillera-lejana.webp")
    m = range_layer(R_MID, .40, .74, 2); d = ImageDraw.Draw(m)
    px = int(.70 * W); top = R_MID[px]
    for i in range(5):
        y = top - 30 - i * 26; ww = 46 - i * 6
        d.polygon([(px - ww, y + 10), (px + ww, y + 10), (px + ww * .6, y), (px - ww * .6, y)], fill=(*mix(WASHI, SUMI, .45), 255))
        d.rectangle([px - ww * .45, y + 10, px + ww * .45, y + 26], fill=(*mix(WASHI, SUMI, .45), 255))
    d.line([px, top - 170, px, top - 130], fill=(*mix(WASHI, SUMI, .45), 255), width=3)
    save(m, "hero/h05-cordillera-media.webp")
    h06()
    save(on_black_bands([(.5, .04, .7), (.6, .05, .9), (.72, .06, 1)], seed=7), "hero/h07-niebla.webp")
    save(torii(600, 660), "hero/h08-torii.webp", 90); h09()
    t01(); t02()
    save(skyline(R_FAR, .25, .7, 11, fade=.66), "transicion/t03-megaestructuras-lejanas.webp")
    save(skyline(R_MID, .45, 1.2, 13, tower=.70, fade=.76), "transicion/t04-ciudad-media.webp")
    t05(); save(torii(600, 660, "concrete"), "transicion/t06-puerta-hormigon.webp", 90); t07()
    save(on_black_bands([(.5, .04, .5), (.6, .05, .7), (.72, .06, .8)], tint=(255, 120, 100), seed=9), "transicion/t09-smog-neon.webp")
    i04(); i05()
    p01()
    bamboo("filosofia/p02-bambu-medio.webp", .42, [.08, .14, .2, .26, .74, .8, .86, .93], 16)
    bamboo("filosofia/p03-bambu-cercano.webp", .88, [.02, .1, .91, .98], 64)
    p04(); save(torii(1200, 1000), "filosofia/p05-torii-frontal.webp", 90)
    j01(); c01(); c03()
