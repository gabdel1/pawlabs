"""A 24-second upright "name all five" video: five dogs as shadows, easy to expert, each one lit up with its name.

    python3 scripts/video_name_five.py logo.png Outfit.ttf out.mp4 "Easy=corgi.png=Pembroke Welsh Corgi" ... (five)
    ... out.png --at=5     one frame only
    ... --title="Name these five terriers"     another line at the top

The pictures are dogs on a transparent background, made for the game
(public/games/dogs). The answers are in the video, so no answer comment is needed.
Needs Pillow, numpy and ffmpeg, which the live server does not have: run it elsewhere.
Words stay between y 285 and 1500, so nothing is lost in a 4:5 crop or under Facebook's buttons.
"""
import math, subprocess, sys, tempfile, wave
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont

plain = [a for a in sys.argv[1:] if not a.startswith('--')]
opt = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--'))
LOGO, FONT, OUT = plain[:3]
DOGS = [a.split('=') for a in plain[3:]]
W, H, FPS = 1080, 1920, 30
GUESS, SHOW, END = 3.0, 1.2, 3.2
EACH = GUESS + SHOW
LENGTH = EACH * len(DOGS) + END
DARK, GREEN, DEEP, LIME, WHITE, MUTED = (9, 32, 25), (24, 80, 62), (15, 51, 39), (198, 241, 53), (255, 255, 255), (178, 214, 200)
CX, CY, DISC = 540, 890, 410


@lru_cache(None)
def font(size, weight=800):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([weight])
    return f


def ease(x):
    x = min(max(x, 0), 1)
    return x * x * (3 - 2 * x)


def pop(x):
    """0 to 1 with a small overshoot."""
    x = min(max(x, 0), 1)
    return 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2


def load(path, w, h):
    d = Image.open(path).convert('RGBA')
    d = d.crop(d.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox())
    k = min(w / d.width, h / d.height)
    d = d.resize((round(d.width * k), round(d.height * k)), Image.LANCZOS)
    s = Image.new('RGBA', d.size, DARK + (0,))
    s.putalpha(d.getchannel('A'))
    return d, s


dogs = [(level, name, *load(path, 640, 540), load(path, 168, 140)[0]) for level, path, name in DOGS]
logo = Image.open(LOGO).convert('RGBA')
logo = logo.resize((round(64 * logo.width / logo.height), 64), Image.LANCZOS)

yy, xx = np.mgrid[0:H, 0:W]
far = np.clip(np.hypot(xx - CX, yy - CY) / 1250, 0, 1)[..., None]
BACK = Image.fromarray((np.array(GREEN) * (1 - far) + np.array(DEEP) * far).astype('uint8'))


def circle(im, x, y, r, fill):
    s = Image.new('L', (r * 4, r * 4), 0)
    ImageDraw.Draw(s).ellipse([0, 0, r * 4 - 1, r * 4 - 1], fill=255)
    im.paste(fill, (x - r, y - r), s.resize((r * 2, r * 2), Image.LANCZOS))


STAGE = BACK.copy()
circle(STAGE, CX, CY, DISC + 26, (36, 107, 84))
circle(STAGE, CX, CY, DISC, LIME)


def words(im, x, y, s, size, fill=WHITE, anchor='ms', weight=800, wide=960):
    while font(size, weight).getlength(s) > wide:
        size -= 2
    ImageDraw.Draw(im).text((x, y), s, font=font(size, weight), fill=fill, anchor=anchor)


def dots(im, n, lit):
    d = ImageDraw.Draw(im)
    for i in range(len(dogs)):
        x = CX + (i - (len(dogs) - 1) / 2) * 92
        d.rounded_rectangle([x - 36, 1352, x + 36, 1366], 7, fill=LIME if i < n or (i == n and lit) else WHITE if i == n else (52, 112, 91))


def frame(t):
    n = int(t / EACH)
    if n >= len(dogs):
        return ending(t - EACH * len(dogs))
    im, u = STAGE.copy(), t - n * EACH
    level, name, dog, shade, _ = dogs[n]
    lit = u >= GUESS
    # The first dog is whole from the first frame, which is the cover.
    size = (0.8 + 0.2 * pop(u / 0.35)) if n else 0.96 + 0.04 * pop(u / 0.35)
    size *= 1 + (0.05 * (1 - ease((u - GUESS) / 0.35)) if lit else 0.012 * math.sin(u * 3))
    layer = Image.blend(shade, dog, ease((u - GUESS) / 0.18)) if lit else shade
    layer = layer.resize((round(dog.width * size), round(dog.height * size)), Image.BICUBIC)
    im.paste(layer, (CX - layer.width // 2, CY + 275 - layer.height), layer)
    words(im, CX, 345, opt.get('title', 'Can you name all five?'), 88)
    words(im, CX, 412, f'{n + 1}. {level}', 52, LIME, weight=700)
    dots(im, n, lit)
    if lit:
        words(im, CX, 1462, name, 84, LIME)
    else:
        left = 1 - u / GUESS
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([CX - 230, 1420, CX + 230, 1444], 12, fill=(52, 112, 91))
        if left > 0.03:
            d.rounded_rectangle([CX - 230, 1420, CX - 230 + 460 * left, 1444], 12, fill=WHITE)
    im.paste(logo, (CX - logo.width // 2, 1545), logo)
    return im


def ending(t):
    im = BACK.copy()
    words(im, CX, 470, 'How many did', 124)
    words(im, CX, 600, 'you get?', 124, LIME)
    for i, d in enumerate(dogs):
        on = pop((t - 0.08 * i) / 0.3)
        x, y = (270, 540, 810, 405, 675)[i], (800, 800, 800, 1060, 1060)[i]
        r = round(118 * max(on, 0.05))
        circle(im, x, y, r, LIME)
        if on > 0.6:
            im.paste(d[4], (x - d[4].width // 2, y + 62 - d[4].height), d[4])
    words(im, CX, 1310, 'Five new shadows every day', 56, weight=700)
    words(im, CX, 1385, 'on pawlabs.org', 56, LIME, weight=700)
    if 'credit' in opt:
        words(im, CX, 1465, opt['credit'], 28, MUTED, weight=500)
    im.paste(logo, (CX - logo.width // 2, 1545), logo)
    return im


if 'at' in opt:
    frame(float(opt['at'])).save(OUT)
    sys.exit()

RATE = 44100
sound = np.zeros(int(RATE * LENGTH))


def note(start, pitch, length=0.3, loud=0.22, fall=14):
    n = np.arange(int(RATE * length)) / RATE
    tone = loud * np.minimum(n * 200, 1) * np.exp(-n * fall) * (np.sin(2 * math.pi * pitch * n) + 0.25 * np.sin(4 * math.pi * pitch * n))
    i = int(start * RATE)
    sound[i:i + len(n)] += tone[:max(0, len(sound) - i)]


for k in range(len(dogs)):
    for i in range(6):
        note(k * EACH + i * GUESS / 6, 440 if i % 2 == 0 else 330, 0.16, 0.20, 24)
    for p in (523, 659, 784):
        note(k * EACH + GUESS, p * 2 ** (k / 12), 0.9, 0.12, 5)
for i, p in enumerate((523, 659, 784, 1047)):
    note(len(dogs) * EACH + i * 0.11, p, 0.8, 0.18, 6)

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
