"""A 15-second upright video: how often each of America's ten favourite breeds has won Westminster.

    python3 scripts/video_westminster.py src/data/westminster.json src/data/breed-popularity.json logo.png Outfit.ttf out.mp4
    ... out.png --at=9     one frame only

Tenth favourite first, the No. 1 breed last. Needs Pillow and ffmpeg, which the live server does not have:
run it elsewhere. logo.png is lockupSvg('white') from src/lib/brand-mark.ts; Outfit.ttf is the variable font.
Words stay between y 200 and 1500, clear of Facebook's own buttons and caption.
"""
import json, math, struct, subprocess, sys, tempfile, wave
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont

SHOW, POPULAR, LOGO, FONT, OUT = sys.argv[1:6]
AT = next((float(a[5:]) for a in sys.argv[6:] if a.startswith('--at=')), None)
W, H, FPS, K = 1080, 1920, 30, 2
BG, TRACK, BAR, LIME = (15, 51, 39), (28, 74, 58), (38, 133, 101), (194, 240, 48)
INK, MUTED = (255, 255, 255), (178, 214, 200)
X, FULL, TOP, PITCH, ROW = 60, 880, 500, 84, 70

show = json.load(open(SHOW))
wins = {b['slug']: b['wins'] for b in show['breeds']}
year = json.load(open(POPULAR))['years'][-1]
ten = [(b['breed'], wins.get(b['slug'], 0)) for b in year['top']]
most = max(n for _, n in ten)
when, t = {}, 1.4
for place in range(10, 0, -1):
    when[place] = t
    t += 0.85 if place > 4 else 1.05
LENGTH = 15.0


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

    text(X, 290, 'Has your dog\'s breed', 68, 800)
    text(X, 370, 'ever won Westminster?', 68, 800, LIME)
    text(X, 428, f'Best in Show wins, 1907 to {show["winners"][-1]["year"]}. America\'s top ten breeds.', 30, 500, MUTED)
    for place, (name, n) in enumerate(ten, 1):
        y = TOP + (place - 1) * PITCH
        mid = y + ROW / 2
        since = t - when[place]
        box(X, y, X + FULL, y + ROW, TRACK)
        text(X + 24, mid, str(place), 34, 700, MUTED, 'lm')
        if since < 0:
            text(X + 90, mid, name, 38, 700, mix(TRACK, MUTED, 0.75), 'lm')
            text(X + FULL - 24, mid, '?', 38, 700, mix(TRACK, MUTED, 0.6), 'rm')
            continue
        ease = 1 - (1 - min(since / 0.5, 1)) ** 3
        if n:
            box(X, y, X + max(20, (FULL - 130) * n / most * ease), y + ROW, BAR)
            text(X + 24, mid, str(place), 34, 700, INK, 'lm')
        text(X + 90, mid, name, 38, 700, INK, 'lm')
        text(X + FULL - 24, mid, str(round(n * ease)) if n else 'Never', 42, 800, INK if n else mix(TRACK, LIME, ease), 'rm')
    done = min(max((t - when[1] - 0.8) / 0.4, 0), 1)
    if done:
        text(X, 1412, 'Will one of the five win in 2027?', 56, 800, mix(BG, LIME, done))
    text(X, 1462, f'Order: American Kennel Club, {year["year"]}. All Poodle sizes together.', 25, 500, MUTED)
    text(X, 1494, 'Wins: Westminster Kennel Club.', 25, 500, MUTED)
    im.paste(logo, (X * K, 1530 * K), logo)
    text(X + FULL, 1572, 'pawlabs.org', 32, 700, INK, 'rs')
    return im.reduce(K)


if AT is not None:
    frame(AT).save(OUT)
    sys.exit()

# A rising note for a breed that has won, a low one for a breed that never has.
RATE = 44100
sound = [0.0] * int(RATE * LENGTH)
for place, start in when.items():
    pitch = 440 * 2 ** ((10 - place) / 12) if ten[place - 1][1] else 196
    for i in range(int(RATE * 0.4)):
        k = int(start * RATE) + i
        if k < len(sound):
            sound[k] += 0.28 * min(i / 200, 1) * math.exp(-i / RATE * 11) * math.sin(2 * math.pi * pitch * i / RATE)
with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
    with wave.open(tmp.name, 'wb') as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(RATE)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1, min(1, s)) * 32000)) for s in sound))
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-i', tmp.name, '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
                           '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
    for n in range(int(LENGTH * FPS)):
        ff.stdin.write(frame(n / FPS).tobytes())
    ff.stdin.close()
    sys.exit(ff.wait())
