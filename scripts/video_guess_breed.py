"""A 12-second upright "guess the breed" video: a real dog's shadow, a torch that shows a little of its coat, and a clock.

    python3 scripts/video_guess_breed.py cutout.png logo.png Outfit.ttf out.mp4 [--torch=x,y;x,y;...]
    ... out.png --at=5     one frame only
    ... --line='Only its shadow. Can you name it?' --note='Picture made|with AI'
        for an AI-made picture: the words under the title, and small print in the lower
        left corner (a | starts a new line). Without them it is the real-dog video.

cutout.png is the dog on a transparent background, cut from a free photo of a real dog
(sources in docs/growth/facebook-puzzles.md), or one of the game's own AI-made dogs
in public/games/dogs, which must never be called real: give --line and --note. The torch points are fractions of the dog's
box: keep them on the body, away from the face. The answer is never shown.
Needs Pillow, numpy and ffmpeg, which the live server does not have: run it elsewhere.
Words stay between y 285 and 1500, so nothing is lost in a 4:5 crop or under Facebook's buttons.
"""
import math, struct, subprocess, sys, tempfile, wave
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

CUT, LOGO, FONT, OUT = sys.argv[1:5]
opt = dict(a[2:].split('=', 1) for a in sys.argv[5:] if a.startswith('--'))
W, H, FPS, LENGTH = 1080, 1920, 30, 12.0
DARK, GREEN, DEEP, LIME, WHITE, MUTED = (9, 32, 25), (24, 80, 62), (15, 51, 39), (198, 241, 53), (255, 255, 255), (178, 214, 200)
CX, CY, DISC = 540, 905, 430           # the lit circle behind the dog
CLOCK = (4.0, 9.0)                     # five seconds, counted down
TORCH = (1.7, 9.0)
path = [tuple(map(float, p.split(','))) for p in opt.get('torch', '0.35,0.45;0.75,0.4;0.6,0.75;0.4,0.6').split(';')]
LINE = opt.get('line', 'Real dog. Only its shadow.')
NOTE = [n.strip() for n in opt.get('note', '').split('|') if n.strip()]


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


dog = Image.open(CUT).convert('RGBA')
dog = dog.crop(dog.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox())
k = min(770 / dog.width, 640 / dog.height)
dog = dog.resize((round(dog.width * k), round(dog.height * k)), Image.LANCZOS)
shade = Image.new('RGBA', dog.size, DARK + (0,))
shade.putalpha(dog.getchannel('A'))
logo = Image.open(LOGO).convert('RGBA')
logo = logo.resize((round(64 * logo.width / logo.height), 64), Image.LANCZOS)

yy, xx = np.mgrid[0:H, 0:W]
far = np.clip(np.hypot(xx - CX, yy - CY) / 1250, 0, 1)[..., None]
BACK = Image.fromarray((np.array(GREEN) * (1 - far) + np.array(DEEP) * far).astype('uint8'))


def disc(r, fill):
    s = Image.new('L', (r * 4, r * 4), 0)
    ImageDraw.Draw(s).ellipse([0, 0, r * 4 - 1, r * 4 - 1], fill=255)
    m = s.resize((r * 2, r * 2), Image.LANCZOS)
    return Image.new('RGB', m.size, fill), m


def paw(size, fade):
    s = Image.new('L', (size * 4, size * 4), 0)
    d = ImageDraw.Draw(s)
    u = size * 4 / 100
    for x, y, a, b in ((50, 68, 25, 21), (17, 42, 10, 14), (38, 21, 10, 15), (62, 21, 10, 15), (83, 42, 10, 14)):
        d.ellipse([(x - a) * u, (y - b) * u, (x + a) * u, (y + b) * u], fill=fade)
    return s.resize((size, size), Image.LANCZOS)


LIT, RING = disc(DISC, LIME), disc(DISC + 26, (36, 107, 84))
PAWS = [(paw(z, 22).rotate(r, expand=True), x, y, v) for z, r, x, y, v in ((120, 18, 60, 1700, 26), (90, -20, 900, 1500, 34), (150, 8, 850, 300, 22), (80, -12, 120, 620, 40), (110, 25, 480, 1800, 30))]


def words(im, x, y, s, size, fill=WHITE, anchor='ms', weight=800, scale=1.0, alpha=1.0):
    f = font(max(8, round(size * scale)), weight)
    if alpha >= 1:
        ImageDraw.Draw(im).text((x, y), s, font=f, fill=fill, anchor=anchor)
    elif alpha > 0:
        m = Image.new('L', im.size, 0)
        ImageDraw.Draw(m).text((x, y), s, font=f, fill=round(255 * alpha), anchor=anchor)
        im.paste(Image.new('RGB', im.size, fill), (0, 0), m)


def torch_at(t):
    f = (t - TORCH[0]) / (TORCH[1] - TORCH[0]) * (len(path) - 1)
    i = min(int(f), len(path) - 2)
    e = ease(f - i)
    return [path[i][j] + (path[i + 1][j] - path[i][j]) * e for j in (0, 1)]


def frame(t):
    im = BACK.copy()
    for p, x, y, v in PAWS:
        y = (y - v * t + 200) % (H + 400) - 200
        im.paste(Image.new('RGB', p.size, WHITE), (x, round(y)), p)
    beat = max(0, 1 - (t % 1) * 3) if CLOCK[0] <= t < CLOCK[1] else 0
    im.paste(RING[0], (CX - DISC - 26, CY - DISC - 26), RING[1])
    im.paste(LIT[0], (CX - DISC, CY - DISC), LIT[1])

    # Whole from the first frame, which is the cover. Then it breathes and leans a little.
    size = (0.88 + 0.12 * pop(t / 0.55)) * (1 + 0.010 * math.sin(t * 2.6) + 0.018 * beat)
    lean = 1.5 * math.sin(t * 1.7) if t > 0.5 else 0
    w, h = max(2, round(dog.width * size)), max(2, round(dog.height * size))
    layer = shade.copy()
    if TORCH[0] <= t <= TORCH[1]:
        on = min(ease((t - TORCH[0]) / 0.4), ease((TORCH[1] - t) / 0.4))
        fx, fy = torch_at(t)
        r = 92
        spot = Image.new('L', dog.size, 0)
        x, y = fx * dog.width, fy * dog.height
        ImageDraw.Draw(spot).ellipse([x - r, y - r, x + r, y + r], fill=round(255 * on))
        spot = spot.filter(ImageFilter.GaussianBlur(9))
        a = layer.getchannel('A')
        layer = Image.composite(dog, layer, spot)
        layer.putalpha(a)
    layer = layer.resize((w, h), Image.BILINEAR).rotate(lean, Image.BICUBIC, expand=True)
    floor = CY + 330
    im.paste(layer, (CX - layer.width // 2, floor - layer.height + round(6 * math.sin(t * 2.6))), layer)

    words(im, CX, 372, 'Guess the breed', 118)
    ask, hint = ease((t - 0.7) / 0.4) * (1 - ease((t - 9.2) / 0.3)), ease((t - 9.4) / 0.4)
    words(im, CX, 440, LINE, 40, MUTED, weight=600)
    for i, part in enumerate(NOTE):     # clear of the ring, the clock and the closing words
        words(im, 56, 1352 + i * 40, part, 32, MUTED, anchor='ls', weight=600)
    if t < CLOCK[0]:
        words(im, CX, 1462, 'Watch the torch', 60, LIME, alpha=ask)
    elif t < CLOCK[1]:
        left = CLOCK[1] - t
        d = ImageDraw.Draw(im)
        d.arc([CX - 72, 1370, CX + 72, 1514], -90, -90 + 360 * left / 5, fill=LIME, width=14)
        words(im, CX, 1444, str(math.ceil(left)), 84, anchor='mm', scale=1 + 0.22 * beat)
    else:
        words(im, CX, 1428, 'What is it?', 88, LIME, alpha=max(hint, 0.02))
        words(im, CX, 1494, 'There is a hint in the first comment', 42, WHITE, weight=600, alpha=max(hint, 0.02))
    im.paste(logo, (CX - logo.width // 2, 1545), logo)
    return im


if 'at' in opt:
    frame(float(opt['at'])).save(OUT)
    sys.exit()

RATE = 44100
sound = np.zeros(int(RATE * LENGTH))


def note(start, pitch, length=0.3, loud=0.22, fall=14):
    n = np.arange(int(RATE * length)) / RATE
    wave_ = loud * np.minimum(n * 200, 1) * np.exp(-n * fall) * (np.sin(2 * math.pi * pitch * n) + 0.25 * np.sin(4 * math.pi * pitch * n))
    i = int(start * RATE)
    sound[i:i + len(n)] += wave_[:max(0, len(sound) - i)]


for i, p in enumerate((392, 523, 659)):
    note(0.08 + i * 0.12, p)
for i in range(5):
    note(CLOCK[0] + i, 440, 0.2, 0.26, 22)
    note(CLOCK[0] + i + 0.5, 330, 0.12, 0.10, 30)
for p in (523, 659, 784):
    note(CLOCK[1], p, 1.4, 0.13, 3)

with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
    with wave.open(tmp.name, 'wb') as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(RATE)
        w.writeframes((np.clip(sound, -1, 1) * 32000).astype('<i2').tobytes())
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-i', tmp.name, '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
                           '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
    for n in range(int(LENGTH * FPS)):
        ff.stdin.write(frame(n / FPS).tobytes())
    ff.stdin.close()
    sys.exit(ff.wait())
