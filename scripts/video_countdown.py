"""A 17-second upright video for Facebook reels: the ten breeds most often afraid of a noise, counted down.

    python3 scripts/video_countdown.py src/data/firework-fear.json fireworks logo.png Outfit.ttf out.mp4
    ... out.png --at=9.5   one frame only
    ... out.mp4 --calm     the ten least often afraid instead

Needs Pillow and ffmpeg, which the live server does not have: run it elsewhere.
logo.png is lockupSvg('white') from src/lib/brand-mark.ts; Outfit.ttf is the variable font.
Words stay between y 200 and 1500, clear of Facebook's own buttons and caption.
"""
import json, math, struct, subprocess, sys, tempfile, wave
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont

DATA, NOISE, LOGO, FONT, OUT = sys.argv[1:6]
AT = next((float(a[5:]) for a in sys.argv[6:] if a.startswith('--at=')), None)
CALM = '--calm' in sys.argv
W, H, FPS, K = 1080, 1920, 30, 2
BG, TRACK, BAR, TOPBAR, GREY = (15, 51, 39), (28, 74, 58), (38, 133, 101), (194, 240, 48), (110, 130, 121)
INK, MUTED, DARK = (255, 255, 255), (178, 214, 200), (15, 51, 39)
X, FULL, TOP, PITCH, ROW = 60, 880, 478, 78, 64
SHORT = {'German Spitz, small (Kleinspitz)': 'Small German Spitz', 'German Spitz, medium (Mittelspitz)': 'Medium German Spitz'}

data = json.load(open(DATA))
ten = data['breeds'][:-11:-1] if CALM else data['breeds'][:10]
assert [b['pct'] for b in ten] == sorted((b['pct'] for b in ten), reverse=not CALM)
for b in [*ten, data['allDogs']]:
    b['pct'] = 100 * b['often'] / b['dogs']  # the file's figure is already rounded once
# When each place is shown: tenth first, with a longer wait before each of the last three.
when, t = {}, 1.5
for place in range(10, 0, -1):
    t += 1.5 if place <= 3 else 0
    when[place] = t
    t += 0 if place <= 3 else 0.85
LENGTH = when[1] + 5.0


@lru_cache(None)
def font(size, weight):
    f = ImageFont.truetype(FONT, size * K)
    f.set_variation_by_axes([weight])
    return f


logo = Image.open(LOGO).convert('RGBA')
logo = logo.resize((round(58 * K * logo.width / logo.height), 58 * K), Image.LANCZOS)


def mix(a, b, f):
    return tuple(round(p + (q - p) * f) for p, q in zip(a, b))


def frame(t):
    im = Image.new('RGB', (W * K, H * K), BG)
    d = ImageDraw.Draw(im)

    def text(x, y, s, size, weight=700, fill=INK, anchor='ls'):
        d.text((x * K, y * K), s, font=font(size, weight), fill=fill, anchor=anchor)

    def box(x0, y0, x1, y1, fill):
        d.rounded_rectangle([x0 * K, y0 * K, x1 * K, y1 * K], 8 * K, fill=fill)

    text(X, 290, 'Which dogs are least' if CALM else 'Which dogs are most', 74, 800)
    text(X, 370, f'afraid of {NOISE}?', 74, 800, TOPBAR)
    text(X, 424, f'Share of dogs often afraid. Survey of {data["allDogs"]["dogs"]:,} dogs.', 32, 500, MUTED)
    for place, b in enumerate(ten, 1):
        y = TOP + (place - 1) * PITCH
        mid = y + ROW / 2
        since = t - when[place]
        box(X, y, X + FULL, y + ROW, TRACK)
        if since < 0:
            text(X + 24, mid, str(place), 34, 700, MUTED, 'lm')
            text(X + 86, mid, '?', 34, 700, mix(TRACK, MUTED, 0.55), 'lm')
            continue
        grow = 1 - (1 - min(since / 0.55, 1)) ** 3
        end = X + max(20, FULL * b['pct'] / 100 * grow)
        box(X, y, end, y + ROW, TOPBAR if place == 1 else BAR)
        name = SHORT.get(b['name'], b['name'])
        # Dark words only where the finished bright bar is behind them.
        width = FULL * b['pct'] / 100
        ink = [DARK if place == 1 and width > at else INK for at in (40, 400)]
        show = min(since / 0.2, 1)
        text(X + 24, mid, str(place), 34, 700, mix(TRACK, ink[0], show), 'lm')
        text(X + 86, mid, name, 38, 700, mix(TRACK, ink[1], show), 'lm')
        text(X + FULL - 24, mid, f'{round(b["pct"] * grow)}%', 40, 800, INK, 'rm')
    y = TOP + 10 * PITCH + 14
    box(X, y, X + FULL, y + ROW, TRACK)
    box(X, y, X + FULL * data['allDogs']['pct'] / 100, y + ROW, GREY)
    text(X + 24, y + ROW / 2, 'All dogs', 36, 700, INK, 'lm')
    text(X + FULL - 24, y + ROW / 2, f'{round(data["allDogs"]["pct"])}%', 40, 800, INK, 'rm')
    done = min(max((t - when[1] - 0.9) / 0.4, 0), 1)
    if done:
        text(X, 1412, 'How does yours cope?', 56, 800, mix(BG, TOPBAR, done))
    text(X, 1462, 'Told by owners in Finland. 75 breeds with 50 or more dogs.', 25, 500, MUTED)
    text(X, 1494, 'Close places could be chance. Salonen et al. 2020 (CC BY 4.0).', 25, 500, MUTED)
    im.paste(logo, (X * K, 1530 * K), logo)
    text(X + FULL, 1572, 'pawlabs.org', 32, 700, INK, 'rs')
    return im.reduce(K)


if AT is not None:
    frame(AT).save(OUT)
    sys.exit()

# One soft note per place, climbing towards first.
RATE = 44100
sound = [0.0] * int(RATE * LENGTH)
for place, start in when.items():
    pitch = 330 * 2 ** ((10 - place) / 12 * 1.2)
    for i in range(int(RATE * 0.35)):
        k = int(start * RATE) + i
        if k < len(sound):
            sound[k] += 0.28 * min(i / 200, 1) * math.exp(-i / RATE * 13) * math.sin(2 * math.pi * pitch * i / RATE)
with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
    with wave.open(tmp.name, 'wb') as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(RATE)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1, min(1, s)) * 32000)) for s in sound))
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-i', tmp.name, '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
                           '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
    for n in range(int(LENGTH * FPS)):
        ff.stdin.write(frame(n / FPS).tobytes())
    ff.stdin.close()
    sys.exit(ff.wait())
