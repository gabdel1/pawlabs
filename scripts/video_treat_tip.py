"""An 11-second upright tip: a treat straight after every firework bang.

    python3 scripts/video_treat_tip.py logo.png Outfit.ttf dog.webp out.mp4
    ... out.png --at=5     one frame only

The sound is a few soft notes and never a bang, so it is safe to play next to a dog.
Figures: Riemer 2020, as on /guides/dogs-and-fireworks. The dog is one of the game's pictures.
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
INTRO, ROUND, ROUNDS, STAT, END = 1.8, 1.3, 3, 2.7, 2.6
T1 = INTRO + ROUND * ROUNDS
T2 = T1 + STAT
LENGTH = T2 + END
GREEN, DEEP, LIME, WHITE, MUTED = (24, 80, 62), (9, 32, 25), (198, 241, 53), (255, 255, 255), (178, 214, 200)
CX, CY, DISC = 540, 960, 340
# Where the dog's mouth is, as a share of its picture.
MX, MY = (float(v) for v in opt.get('mouth', '0.05,0.34').split(','))


@lru_cache(None)
def font(size, weight=800):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([weight])
    return f


def ease(x):
    x = min(max(x, 0), 1)
    return x * x * (3 - 2 * x)


def pop(x):
    x = min(max(x, 0), 1)
    return 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2


dog = Image.open(DOG).convert('RGBA')
dog = dog.crop(dog.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox())
k = min(520 / dog.width, 470 / dog.height)
dog = dog.resize((round(dog.width * k), round(dog.height * k)), Image.LANCZOS)
logo = Image.open(LOGO).convert('RGBA')
logo = logo.resize((round(64 * logo.width / logo.height), 64), Image.LANCZOS)

yy = np.linspace(0, 1, H)[:, None, None]
STAGE = Image.fromarray(np.broadcast_to(np.array(DEEP) * (1 - yy) + np.array(GREEN) * yy, (H, W, 3)).astype('uint8'))
big = Image.new('L', (DISC * 8, DISC * 8), 0)
ImageDraw.Draw(big).ellipse([0, 0, DISC * 8 - 1, DISC * 8 - 1], fill=255)


def disc(im, r, fill):
    im.paste(fill, (CX - r, CY - r), big.resize((r * 2, r * 2), Image.LANCZOS))


BONE = Image.new('RGBA', (520, 260), (0, 0, 0, 0))
_d = ImageDraw.Draw(BONE)
for x in (80, 440):
    for y in (80, 180):
        _d.ellipse([x - 72, y - 72, x + 72, y + 72], fill=(214, 150, 84, 255))
_d.rectangle([80, 75, 440, 185], fill=(214, 150, 84, 255))
BONE = BONE.resize((104, 52), Image.LANCZOS)


def words(im, y, s, size, fill=WHITE, weight=800, wide=960):
    while font(size, weight).getlength(s) > wide:
        size -= 2
    ImageDraw.Draw(im).text((CX, y), s, font=font(size, weight), fill=fill, anchor='ms')


def burst(im, x, y, u, colour, reach):
    """A silent firework: lines that run outwards and fade."""
    if not 0 <= u < 1:
        return
    s = Image.new('RGBA', (W, H), colour + (0,))
    d, a = ImageDraw.Draw(s), round(255 * (1 - u) ** 0.8)
    out, tail = reach * (1 - (1 - u) ** 3), reach * max(0, 1 - (1 - u) ** 3 - 0.35 * (1 - u))
    for i in range(16):
        r = i * math.pi / 8 + 0.12
        q = 1 if i % 2 else 0.72
        d.line([x + tail * q * math.cos(r), y + tail * q * math.sin(r), x + out * q * math.cos(r), y + out * q * math.sin(r)], fill=colour + (a,), width=9)
    im.paste(s, (0, 0), s)


SPOTS = [(850, 610, LIME), (230, 600, (255, 205, 92)), (840, 640, (255, 150, 130))]


def frame(t):
    im = STAGE.copy()
    n = int((t - INTRO) / ROUND) if t >= INTRO else -1
    u = (t - INTRO) - n * ROUND if n >= 0 else 0
    playing = 0 <= n < ROUNDS
    if t < INTRO:
        burst(im, 860, 640, 0.42 + 0.02 * math.sin(t * 3), LIME, 170)
        burst(im, 215, 640, 0.42 - 0.02 * math.sin(t * 3), (255, 205, 92), 150)
    if playing:
        x, y, c = SPOTS[n]
        burst(im, x, y, u / 1.0, c, 270)
    disc(im, DISC + 24, (36, 107, 84))
    disc(im, DISC, LIME)
    # A small start at the flash, then a hop for the treat.
    hop = shake = 0
    if playing:
        if u < 0.35:
            shake = 7 * math.sin(u * 60) * (1 - u / 0.35)
        if u > 0.8:
            hop = 34 * math.sin(math.pi * min((u - 0.8) / 0.4, 1))
    x0, y0 = CX - dog.width // 2 + round(shake), CY + 225 - dog.height - round(hop)
    im.paste(dog, (x0, y0), dog)
    if playing and 0.45 <= u < 0.86:
        f = (u - 0.45) / 0.41
        tx, ty = CX - dog.width // 2 + MX * dog.width, CY + 225 - dog.height + MY * dog.height
        b = BONE.rotate(-50 + 70 * f, Image.BICUBIC, expand=True)
        im.paste(b, (round(tx - 40 * (1 - f) - b.width / 2), round(ty - 430 * (1 - f * f) - b.height / 2)), b)
    if t < INTRO:
        words(im, 385, 'Fireworks tonight?', 104)
        words(im, 480, 'Try the treat trick.', 84, LIME)
        words(im, 1440, 'No bangs in this video', 50, MUTED, 600)
    elif playing:
        if u < 0.45:
            words(im, 440, 'Bang.', round(170 * (0.8 + 0.2 * pop(u / 0.2))))
        else:
            words(im, 440, 'Treat.', round(170 * (0.8 + 0.2 * pop((u - 0.45) / 0.2))), LIME)
        words(im, 1440, 'Every single time', 60, WHITE, 700)
    elif t < T2:
        words(im, 370, 'Over 70% who tried it', 100, LIME)
        words(im, 470, 'said it helped', 100)
        words(im, 1415, 'A treat or a game, straight after each bang', 48, WHITE, 600)
        words(im, 1475, 'Survey of dog owners; 694 had tried it. Riemer, 2020', 34, MUTED, 500)
    else:
        words(im, 370, 'Too scared to eat?', 100)
        words(im, 470, 'Let your dog hide.', 100, LIME)
        words(im, 1415, 'And if it panics, ring your vet.', 54, WHITE, 700)
        words(im, 1480, 'The full plan is on pawlabs.org', 40, MUTED, 600)
    im.paste(logo, (CX - logo.width // 2, 1545), logo)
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


for i, p in enumerate((392, 494, 587)):
    note(0.1 + i * 0.22, p)
for r in range(ROUNDS):
    note(INTRO + r * ROUND + 0.8, 659, 0.7)
    note(INTRO + r * ROUND + 0.92, 784, 0.7)
for i, p in enumerate((392, 494, 587, 784)):
    note(T1 + i * 0.14, p, 1.2, 0.09, 3.5)
for i, p in enumerate((392, 523, 659)):
    note(T2 + i * 0.16, p, 1.6, 0.08, 2.5)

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
