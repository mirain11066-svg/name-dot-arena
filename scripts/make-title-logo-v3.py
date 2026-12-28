from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

# nda-title-logo-v3: techniques absorbed from hanasaqutto game UI material
# roundup (layer-style stacking: bevel/emboss, glow, gradient, pattern)
# and synchlogo game-logo guide (purpose-first motif, outline+shadow for
# legibility, silhouette readable when shrunk, size rhythm).
# Original artwork drawn here; no existing logo or other work copied.

SCALE = 2            # render grid -> final (nearest upscale = dot feel)
W, H = 880, 248      # grid canvas
FONT_PATH = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"

# (char, size, y_offset, rotate, gradient stops top->bottom)
CHARS = [
    ("ネ", 104, 0, -3, [(255,246,200),(255,205,64),(245,158,11)]),
    ("ー", 82, 10, 0, [(255,246,200),(255,205,64),(245,158,11)]),
    ("ム", 100, 4, 2, [(255,246,200),(255,205,64),(245,158,11)]),
    ("ド", 110, -4, -2, [(224,242,254),(56,189,248),(2,105,199)]),
    ("ッ", 74, 26, 3, [(224,242,254),(56,189,248),(2,105,199)]),
    ("ト", 100, 2, 2, [(224,242,254),(56,189,248),(2,105,199)]),
    ("ア", 108, -2, -2, [(255,255,255),(253,164,175),(225,29,72)]),
    ("リ", 98, 4, 2, [(255,255,255),(253,164,175),(225,29,72)]),
    ("ー", 82, 10, 0, [(255,255,255),(253,164,175),(225,29,72)]),
    ("ナ", 106, 0, 3, [(255,255,255),(253,164,175),(225,29,72)]),
]
OUTLINE = (62, 32, 8, 255)      # deep warm brown outer edge
MIDLINE = (255, 255, 255, 255)  # white inner edge (background separation)
SHADOW = (30, 41, 82, 190)      # navy drop shadow

def gradient(size, stops):
    w, h = size
    img = Image.new("RGBA", (w, h))
    px = img.load()
    for y in range(h):
        t = y / max(1, h - 1)
        if t < 0.45:
            a, b, u = stops[0], stops[1], t / 0.45
        else:
            a, b, u = stops[1], stops[2], (t - 0.45) / 0.55
        c = tuple(round(a[i] + (b[i] - a[i]) * u) for i in range(3)) + (255,)
        for x in range(w):
            px[x, y] = c
    return img

def char_layer(ch, size, stops):
    pad = 18
    font = ImageFont.truetype(FONT_PATH, size)
    tmp = Image.new("L", (size * 2, size * 2), 0)
    d = ImageDraw.Draw(tmp)
    bbox = d.textbbox((0, 0), ch, font=font, stroke_width=10)
    w, h = bbox[2] - bbox[0] + pad * 2, bbox[3] - bbox[1] + pad * 2
    mask = Image.new("L", (w, h), 0)
    md = ImageDraw.Draw(mask)
    md.text((pad - bbox[0], pad - bbox[1]), ch, font=font, fill=255)
    # threshold to hard dot edges
    mask = mask.point(lambda v: 255 if v > 110 else 0)

    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    # outer outline (dilated mask via max filter), then white midline
    outer = mask.filter(ImageFilter.MaxFilter(13))
    mid = mask.filter(ImageFilter.MaxFilter(7))
    layer.paste(Image.new("RGBA", (w, h), OUTLINE), (0, 0), outer)
    layer.paste(Image.new("RGBA", (w, h), MIDLINE), (0, 0), mid)
    # gradient face
    face = gradient((w, h), stops)
    # bevel: bright top band + dark bottom band inside the face
    bevel = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bd = ImageDraw.Draw(bevel)
    shifted_up = Image.new("L", (w, h), 0); shifted_up.paste(mask, (0, -5))
    shifted_dn = Image.new("L", (w, h), 0); shifted_dn.paste(mask, (0, 5))
    from PIL import ImageChops
    top_edge = ImageChops.subtract(mask, shifted_dn)   # top rim
    bot_edge = ImageChops.subtract(mask, shifted_up)   # bottom rim
    bevel.paste(Image.new("RGBA", (w, h), (255, 255, 255, 210)), (0, 0), top_edge)
    bevel.paste(Image.new("RGBA", (w, h), (90, 40, 0, 130)), (0, 0), bot_edge)
    face.alpha_composite(bevel)
    # dot pattern texture clipped to face (pattern technique, subtle)
    dots = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    dd = ImageDraw.Draw(dots)
    for yy in range(4, h, 9):
        for xx in range(4 + (yy // 9 % 2) * 4, w, 9):
            dd.ellipse([xx, yy, xx + 2, yy + 2], fill=(255, 255, 255, 70))
    dots.putalpha(ImageChops.multiply(dots.split()[3], mask))
    face.alpha_composite(dots)
    # diagonal gloss highlight, upper-left
    gloss = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gloss)
    gd.polygon([(0, h * 0.42), (w * 0.55, 0), (w * 0.85, 0), (w * 0.25, h * 0.42)],
               fill=(255, 255, 255, 64))
    gloss.putalpha(ImageChops.multiply(gloss.split()[3], mask))
    face.alpha_composite(gloss)
    layer.paste(face, (0, 0), mask)
    return layer

canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
# measure advances
layers = []
for ch, size, yo, rot, stops in CHARS:
    lay = char_layer(ch, size, stops)
    if rot:
        lay = lay.rotate(rot, resample=Image.BILINEAR, expand=True)
        lay.putalpha(lay.split()[3].point(lambda v: 255 if v > 110 else 0))
    layers.append((lay, yo))
total_target = W - 36
overlap = max(0, (sum(l.width for l, _ in layers) - total_target) / (len(layers) - 1))
total = sum(l.width for l, _ in layers) - overlap * (len(layers) - 1)
x = (W - total) // 2
positions = []
for lay, yo in layers:
    y = (H - lay.height) // 2 + yo
    positions.append((lay, round(x), round(y)))
    x += lay.width - overlap
    x = round(x)

# soft glow + hard drop shadow (silhouette first, decoration after)
sil = Image.new("L", (W, H), 0)
for lay, px_, py_ in positions:
    sil.paste(lay.split()[3], (px_, py_), lay.split()[3])
glow = Image.new("RGBA", (W, H), (255, 214, 110, 0))
glow.putalpha(sil.filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.55)))
canvas.alpha_composite(glow)
shadow = Image.new("RGBA", (W, H), SHADOW)
shadow.putalpha(sil.point(lambda v: int(v * 0.75)))
canvas.alpha_composite(shadow, (5, 8))
for lay, px_, py_ in positions:
    canvas.alpha_composite(lay, (px_, py_))

# motif: two mini cards as the dakuten of ド + sparkles (kept small so
# letters stay the subject)
d = ImageDraw.Draw(canvas)
def mini_card(cx, cy, rot, fill, mark):
    card = Image.new("RGBA", (34, 46), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card)
    cd.rounded_rectangle([1, 1, 32, 44], 5, fill=(255, 251, 235, 255),
                         outline=(62, 32, 8, 255), width=3)
    cd.rounded_rectangle([6, 6, 27, 39], 3, fill=fill)
    cd.polygon([(17, 12), (22, 22), (17, 33), (12, 22)], fill=mark)
    card = card.rotate(rot, resample=Image.BILINEAR, expand=True)
    canvas.alpha_composite(card, (cx - card.width // 2, cy - card.height // 2))

# ド is 4th char; place cards above its top-right
do_lay, do_x, do_y = positions[3]
mini_card(do_x + do_lay.width - 34, max(26, do_y + 14), -14, (56, 189, 248, 255), (255, 255, 255, 255))
mini_card(do_x + do_lay.width - 2, max(26, do_y + 10), 12, (251, 191, 36, 255), (255, 255, 255, 255))

def sparkle(cx, cy, r, color):
    d.polygon([(cx, cy - r), (cx + r * 0.28, cy - r * 0.28), (cx + r, cy),
               (cx + r * 0.28, cy + r * 0.28), (cx, cy + r),
               (cx - r * 0.28, cy + r * 0.28), (cx - r, cy),
               (cx - r * 0.28, cy - r * 0.28)], fill=color)

for cx, cy, r, c in [(38, 42, 13, (255, 215, 106, 255)), (W - 40, 48, 15, (125, 211, 252, 255)),
                     (70, H - 36, 10, (253, 164, 175, 255)), (W - 76, H - 32, 11, (255, 215, 106, 255)),
]:
    sparkle(cx, cy, r, c)

# harden alpha, then nearest-upscale for dot feel
canvas.putalpha(canvas.split()[3].point(lambda v: 255 if v > 90 else 0))
final = canvas.resize((W * SCALE, H * SCALE), Image.NEAREST)
import base64, pathlib
out = pathlib.Path(__file__).resolve().parent.parent / "embedded-art" / "title-logo-v3.webp.b64"
import io
buf = io.BytesIO(); final.save(buf, "WEBP", lossless=True)
out.write_text(base64.b64encode(buf.getvalue()).decode())
final.save("/tmp/title-logo-v3.png")
# preview on sky + on dark + shrunk silhouette check
for name, bgc in [("sky", (135, 206, 235, 255)), ("dark", (20, 28, 64, 255))]:
    bg = Image.new("RGBA", final.size, bgc); bg.alpha_composite(final)
    bg.convert("RGB").save(f"/tmp/title-logo-v3-{name}.png")
small = final.resize((final.width // 4, final.height // 4), Image.NEAREST)
bg = Image.new("RGBA", small.size, (135, 206, 235, 255)); bg.alpha_composite(small)
bg.convert("RGB").save("/tmp/title-logo-v3-small.png")
print(final.size)
