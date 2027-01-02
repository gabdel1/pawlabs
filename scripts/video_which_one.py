"""A 13-second upright quiz: two lookalike breeds, "Which one is the ...?", a five-second clock, then the sign to look for.

    python3 scripts/video_which_one.py logo.png Outfit.ttf out.mp4 top.jpg bottom.jpg --ask="the Malamute" --right=B \
        --names="Siberian Husky|Alaskan Malamute" --tell="Blue eyes|mean Husky." --look=".4,.25,.34|.27,.3,.34"
    ... out.png --at=9     one frame only

--look is where the camera goes in each photo after the answer: middle x, middle y
and height of the view, as parts of the photo. Leave it out for no zoom.

The pictures are the square breed photos in public/media, which carry our logo.
The answer is in the video, so no answer comment is needed. Needs Pillow, numpy
and ffmpeg, which the live server does not have: run it elsewhere.
Words stay between y 200 and 1560, clear of the apps' buttons.
"""
import math, subprocess, sys, tempfile, wave
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont

plain = [a for a in sys.argv[1:] if not a.startswith('--')]
opt = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--'))
LOGO, FONT, OUT, TOP, BOTTOM = plain
RIGHT = 'AB'.index(opt['right'])
NAMES, TELL = opt['names'].split('|'), opt['tell'].split('|')
LOOK = [[float(v) for v in p.split(',')] for p in opt['look'].split('|')] if 'look' in opt else None
W, H, FPS, GUESS, LENGTH = 1080, 1920, 30, 6.0, 13.0
GREEN, DEEP, LIME, WHITE, INK = (24, 80, 62), (15, 51, 39), (198, 241, 53), (255, 255, 255), (15, 51, 39)
PW, PH, X, Y = 860, 540, 110, (400, 972)


@lru_cache(None)
def font(size, weight=800):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([weight])
    return f


def ease(x):
    x = min(max(x, 0), 1)
    return x * x * (3 - 2 * x)


def words(im, x, y, s, size, fill=WHITE, anchor='ms', wide=960):
    while font(size).getlength(s) > wide:
        size -= 2
    ImageDraw.Draw(im).text((x, y), s, font=font(size), fill=fill, anchor=anchor)


def rounded(w, h, r):
    m = Image.new('L', (w * 2, h * 2), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, w * 2 - 1, h * 2 - 1], r * 2, fill=255)
    return m.resize((w, h), Image.LANCZOS)


BIG = 3


def photo(path):
    """The whole square photo, three times the size, with its own background stretched out to the sides."""
    w, h = PW * BIG, PH * BIG
    p = Image.open(path).convert('RGB').resize((h, h), Image.LANCZOS)
    side = (w - h) // 2
    out = Image.new('RGB', (w, h))
    out.paste(p.crop((0, 0, 3, h)).resize((side + 1, h)), (0, 0))
    out.paste(p.crop((h - 3, 0, h, h)).resize((side + 1, h)), (w - side - 1, 0))
    out.paste(p, (side, 0))
    return out


@lru_cache(4)
def view(i, z):
    """Photo i, with the camera z (0 to 1) of the way to the part to look at."""
    w, h = PW * BIG, PH * BIG
    x, y, tall = w / 2, h / 2, h
    if z:
        lx, ly, lt = LOOK[i]
        x, y, tall = x + ((w - h) / 2 + lx * h - x) * z, y + (ly * h - y) * z, h + (lt * h - h) * z
    wide = tall * PW / PH
    x, y = min(max(x, wide / 2), w - wide / 2), min(max(y, tall / 2), h - tall / 2)
    return photos[i].resize((PW, PH), Image.LANCZOS, box=(x - wide / 2, y - tall / 2, x + wide / 2, y + tall / 2))


photos, MASK = [photo(TOP), photo(BOTTOM)], rounded(PW, PH, 44)
logo = Image.open(LOGO).convert('RGBA')
logo = logo.resize((round(60 * logo.width / logo.height), 60), Image.LANCZOS)
yy, xx = np.mgrid[0:H, 0:W]
far = np.clip(np.hypot(xx - 540, yy - 950) / 1250, 0, 1)[..., None]
BACK = Image.fromarray((np.array(GREEN) * (1 - far) + np.array(DEEP) * far).astype('uint8'))


def pill(im, x, y, s, size, fill, ink):
    w = round(font(size).getlength(s)) + 56
    h = size + 34
    im.paste(Image.new('RGB', (w, h), fill), (x, y), rounded(w, h, h // 2))
    ImageDraw.Draw(im).text((x + w / 2, y + h / 2), s, font=font(size), fill=ink, anchor='mm')


def frame(t):
    im, lit = BACK.copy(), ease((t - GUESS) / 0.3)
    if t < GUESS:
        words(im, 540, 262, 'Which one is', 84)
        words(im, 540, 350, opt['ask'] + '?', 84, LIME)
    else:
        words(im, 540, 262, TELL[0], 84)
        words(im, 540, 350, TELL[1], 84, LIME)
    for i in range(2):
        p = view(i, round(ease((t - GUESS - 1.2) / 1.1), 4) if LOOK else 0)
        if i == RIGHT and lit:
            r = round(14 * lit)
            im.paste(Image.new('RGB', (PW + 2 * r, PH + 2 * r), LIME), (X - r, Y[i] - r), rounded(PW + 2 * r, PH + 2 * r, 44 + r))
        shown = p if i == RIGHT or not lit else Image.blend(p, Image.new('RGB', p.size, DEEP), 0.28 * lit)
        im.paste(shown, (X, Y[i]), MASK)
        if t < GUESS:
            pill(im, X + 26, Y[i] + 26, 'AB'[i], 60, WHITE, INK)
        else:
            pill(im, X + 26, Y[i] + PH - 102, NAMES[i], 42, LIME if i == RIGHT else WHITE, INK)
    if t < GUESS:
        left = 1 - max(t - 1, 0) / (GUESS - 1)
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([310, 1546, 770, 1570], 12, fill=(52, 112, 91))
        if left > 0.05:
            d.rounded_rectangle([310, 1546, 310 + 460 * left, 1570], 12, fill=WHITE)
    im.paste(logo, (540 - logo.width // 2, 1604), logo)
    return im


if 'at' in opt:
    frame(float(opt['at'])).save(OUT)
    sys.exit()

RATE = 44100
sound = np.zeros(int(RATE * LENGTH))


def note(start, pitch, length, loud, fall):
    n = np.arange(int(RATE * length)) / RATE
    tone = loud * np.minimum(n * 200, 1) * np.exp(-n * fall) * (np.sin(2 * math.pi * pitch * n) + 0.25 * np.sin(4 * math.pi * pitch * n))
    i = int(start * RATE)
    sound[i:i + len(n)] += tone[:max(0, len(sound) - i)]


for i in range(10):
    note(1 + i * 0.5, 440 if i % 2 == 0 else 330, 0.16, 0.20, 24)
for i, p in enumerate((523, 659, 784, 1047)):
    note(GUESS + i * 0.09, p, 1.0, 0.16, 5)

with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
    with wave.open(tmp.name, 'wb') as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(RATE)
        w.writeframes((np.clip(sound, -1, 1) * 32000).astype('<i2').tobytes())
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-i', tmp.name, '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
                           '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
    for n in range(round(LENGTH * FPS)):
        ff.stdin.write(frame(n / FPS).tobytes())
    ff.stdin.close()
    sys.exit(ff.wait())
