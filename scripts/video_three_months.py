"""A 13-second upright clip: three things that change when a puppy turns three months.

    python3 scripts/video_three_months.py logo.png Outfit.ttf puppy.webp out.mp4
    ... out.png --at=5     one frame only

Every fact is on /guides/puppy-first-year-plan, with its source. The puppy is public/art/puppy-800.webp.
Needs Pillow, numpy and ffmpeg, which the live server does not have: run it elsewhere.
Words stay between y 285 and 1500, clear of a 4:5 crop and of the apps' buttons.
"""
import math, subprocess, sys, tempfile, wave
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont

plain = [a for a in sys.argv[1:] if not a.startswith('--')]
opt = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--'))
LOGO, FONT, DOG, OUT = plain
W, H, FPS = 1080, 1920, 30
INTRO, PART, END = 2.0, 2.8, 2.8
LENGTH = INTRO + PART * 3 + END
GREEN, DEEP, LIME, WHITE, MUTED = (24, 80, 62), (9, 32, 25), (198, 241, 53), (255, 255, 255), (178, 214, 200)
CX, CY, DISC, ICONS = 540, 1050, 290, 620


@lru_cache(None)
def font(size, weight=800):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([weight])
    return f


def pop(x):
    x = min(max(x, 0), 1)
    return 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2


dog = Image.open(DOG).convert('RGBA')
dog = dog.crop(dog.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox())
k = min(480 / dog.width, 500 / dog.height)
dog = dog.resize((round(dog.width * k), round(dog.height * k)), Image.LANCZOS)
logo = Image.open(LOGO).convert('RGBA')
logo = logo.resize((round(64 * logo.width / logo.height), 64), Image.LANCZOS)

yy = np.linspace(0, 1, H)[:, None, None]
BASE = Image.fromarray(np.broadcast_to(np.array(DEEP) * (1 - yy) + np.array(GREEN) * yy, (H, W, 3)).astype('uint8'))
big = Image.new('L', (DISC * 8, DISC * 8), 0)
ImageDraw.Draw(big).ellipse([0, 0, DISC * 8 - 1, DISC * 8 - 1], fill=255)
for r, c in ((DISC + 22, (36, 107, 84)), (DISC, LIME)):
    BASE.paste(c, (CX - r, CY - r), big.resize((r * 2, r * 2), Image.LANCZOS))
BASE.paste(logo, (CX - logo.width // 2, 1545), logo)


def words(im, y, s, size, fill=WHITE, weight=800, wide=960):
    while font(size, weight).getlength(s) > wide:
        size -= 2
    ImageDraw.Draw(im).text((CX, y), s, font=font(size, weight), fill=fill, anchor='ms')


def put(im, art, x, y, scale=1.0, alpha=1.0):
    """Paste art, drawn at four times its size, centred on x, y."""
    w, h = round(art.width / 4 * scale), round(art.height / 4 * scale)
    if w < 2 or h < 2 or alpha <= 0:
        return
    a = art.resize((w, h), Image.LANCZOS)
    if alpha < 1:
        a.putalpha(a.getchannel('A').point(lambda v: round(v * alpha)))
    im.paste(a, (round(x - w / 2), round(y - h / 2)), a)


BOWL = Image.new('RGBA', (640, 420), (0, 0, 0, 0))
_d = ImageDraw.Draw(BOWL)
_d.ellipse([110, 30, 530, 250], fill=(176, 112, 60, 255))
_d.polygon([(70, 160), (570, 160), (640, 400), (0, 400)], fill=WHITE + (255,))
_d.rounded_rectangle([50, 130, 590, 190], 30, fill=(222, 236, 230, 255))

PAGE = Image.new('RGBA', (840, 760), (0, 0, 0, 0))
_d = ImageDraw.Draw(PAGE)
_d.rounded_rectangle([20, 60, 820, 750], 70, fill=WHITE + (255,))
_d.rounded_rectangle([20, 60, 820, 250], 70, fill=(255, 150, 130, 255))
_d.rectangle([20, 180, 820, 250], fill=(255, 150, 130, 255))
for x in (230, 610):
    _d.rounded_rectangle([x - 22, 0, x + 22, 130], 22, fill=(222, 236, 230, 255))
_d.text((420, 560), '16', font=font(330), fill=DEEP + (255,), anchor='ms')
_d.text((420, 700), 'weeks', font=font(130, 700), fill=DEEP + (255,), anchor='ms')


def clock(hours):
    c = Image.new('RGBA', (760, 760), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    d.ellipse([10, 10, 750, 750], fill=WHITE + (255,))
    d.pieslice([70, 70, 690, 690], -90, -90 + 30 * hours, fill=LIME + (255,))
    for i in range(12):
        a = i * math.pi / 6
        d.line([380 + 270 * math.sin(a), 380 - 270 * math.cos(a), 380 + 315 * math.sin(a), 380 - 315 * math.cos(a)], fill=DEEP + (255,), width=18)
    a = hours * math.pi / 6
    d.line([380, 380, 380, 130], fill=DEEP + (255,), width=26)
    d.line([380, 380, 380 + 200 * math.sin(a), 380 - 200 * math.cos(a)], fill=DEEP + (255,), width=36)
    d.ellipse([345, 345, 415, 415], fill=DEEP + (255,))
    return c


def frame(t):
    im = BASE.copy()
    n = int((t - INTRO) / PART) if t >= INTRO else -1
    u = (t - INTRO) - n * PART if n >= 0 else t
    # A small hop as each new thing comes in.
    hop = 30 * math.sin(math.pi * min(u / 0.4, 1)) if t > 0.05 else 0
    im.paste(dog, (CX - dog.width // 2, CY + 235 - dog.height - round(hop)), dog)
    grow = pop(u / 0.35)
    if n < 0:
        words(im, 400, 'Puppy turning', 112)
        words(im, 520, '3 months old?', 128, LIME)
        words(im, 1450, 'Three things change now', 58, WHITE, 700)
    elif n == 0:
        gone = min(max((u - 0.9) / 0.4, 0), 1)
        words(im, 370, 'Meals a day', 104)
        words(im, 495, '4' if gone < 0.5 else 'From 4 to 3', 120, LIME)
        for i in range(4):
            x = CX + (i - 1.5) * 190 + 95 * gone
            put(im, BOWL, x, ICONS, 1 - gone if i == 3 else 1, 1 - gone if i == 3 else 1)
        words(im, 1440, 'Still puppy food', 58, WHITE, 700)
        words(im, 1495, 'Merck Veterinary Manual', 34, MUTED, 500)
    elif n == 1:
        words(im, 370, 'Last puppy vaccine', 104)
        words(im, 475, 'at 16 weeks or older', 92, LIME)
        put(im, PAGE, CX, ICONS, grow)
        words(im, 1440, 'Is it booked? Ask your vet.', 58, WHITE, 700)
        words(im, 1495, 'World Small Animal Veterinary Association, 2024', 34, MUTED, 500)
    elif n == 2:
        words(im, 370, 'Potty: it can wait', 104)
        words(im, 475, 'about 3 hours', 104, LIME)
        put(im, clock(3 * min(max((u - 0.2) / 1.1, 0), 1)), CX, ICONS, grow)
        words(im, 1440, 'Some puppies need to go more often', 54, WHITE, 700)
        words(im, 1495, 'American Kennel Club', 34, MUTED, 500)
    else:
        words(im, 385, 'What changes next?', 104)
        words(im, 500, 'We can email you.', 104, LIME)
        words(im, 620, 'Free, at the right age,', 56, WHITE, 600)
        words(im, 690, 'until the first birthday', 56, WHITE, 600)
        words(im, 1460, 'pawlabs.org/puppy', 84, LIME)
    return im


if 'at' in opt:
    frame(float(opt['at'])).save(OUT)
    sys.exit()

RATE = 44100
sound = np.zeros(int(RATE * LENGTH))


def note(start, pitch, length=0.6, loud=0.1, fall=7):
    n = np.arange(int(RATE * length)) / RATE
    tone = loud * np.minimum(n * 40, 1) * np.exp(-n * fall) * (np.sin(2 * math.pi * pitch * n) + 0.2 * np.sin(4 * math.pi * pitch * n))
    i = int(start * RATE)
    sound[i:i + len(n)] += tone[:max(0, len(sound) - i)]


for i, p in enumerate((523, 659, 784)):
    note(0.1 + i * 0.18, p)
for r, chord in enumerate(((440, 587), (494, 659), (587, 784))):
    for i, p in enumerate(chord):
        note(INTRO + r * PART + 0.05 + i * 0.14, p, 0.8)
note(INTRO + 1.1, 330, 0.5, 0.08)
for i, p in enumerate((392, 523, 659, 784)):
    note(INTRO + 3 * PART + 0.05 + i * 0.16, p, 1.6, 0.08, 2.8)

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
