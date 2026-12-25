"""Animated bar chart: the AKC's ten most registered breeds, 1970 to 2005, then the 2025 top ten.

    python3 scripts/video_breed_race.py docs/growth/video/breed-race-data.json logo.png Outfit.ttf out.mp4
    ... out.png --at=12.5   one frame only

Needs Pillow and ffmpeg, which the live server does not have: run it elsewhere.
logo.png is lockupSvg('white') from src/lib/brand-mark.ts; Outfit.ttf is the variable font.

data.json: {breed: [yearly counts from 1970]} from doi.org/10.6084/m9.figshare.715895
"""
import json, subprocess, sys
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont

DATA, LOGO, FONT, OUT = sys.argv[1:5]
AT = next((float(a[5:]) for a in sys.argv[5:] if a.startswith('--at=')), None)
W, H, FPS, K = 1080, 1350, 30, 2
START, HOLD, STEP, TAIL, CARD = 1970, 1.6, 1.05, 1.8, 6.5
BG, INK, MUTED, TRACK = (15, 51, 39), (255, 255, 255), (178, 214, 200), (28, 74, 58)
LEAD = {'Poodle': (209, 85, 154), 'Cocker Spaniel': (74, 144, 226), 'Labrador Retriever': (192, 138, 18)}
OTHER = (86, 140, 119)
SINCE = {'Poodle': 1960, 'Cocker Spaniel': 1983, 'Labrador Retriever': 1991}
NOW = ['French Bulldog', 'Labrador Retriever', 'Golden Retriever', 'German Shepherd', 'Dachshund',
       'Poodle', 'Beagle', 'Rottweiler', 'German Shorthaired Pointer', 'Bulldog']
data = json.load(open(DATA))
N = len(next(iter(data.values())))
RACE = HOLD + STEP * (N - 1) + TAIL
ROWS, TOP, PITCH, BAR, X0, XMAX = 10, 292, 84, 58, 350, 890


@lru_cache(None)
def font(size, weight=700):
    f = ImageFont.truetype(FONT, size * K)
    f.set_variation_by_axes([weight])
    return f


logo = Image.open(LOGO).convert('RGBA')
logo = logo.resize((round(60 * K * logo.width / logo.height), 60 * K), Image.LANCZOS)


def canvas():
    im = Image.new('RGB', (W * K, H * K), BG)
    return im, ImageDraw.Draw(im)


def text(d, x, y, s, size, weight=700, fill=INK, anchor='ls'):
    d.text((x * K, y * K), s, font=font(size, weight), fill=fill, anchor=anchor)


def mix(a, b, t):
    return tuple(round(p + (q - p) * t) for p, q in zip(a, b))


def footer(im, d, lines):
    d.line([(60 * K, 1186 * K), (1020 * K, 1186 * K)], fill=TRACK, width=2 * K)
    for i, l in enumerate(lines):
        text(d, 60, 1230 + i * 32, l, 23, 500, MUTED)
    im.paste(logo, (1020 * K - logo.width, 1290 * K - logo.height), logo)


def values(t):
    p = min(max((t - HOLD) / STEP, 0), N - 1)
    i = min(int(p), N - 2)
    f = p - i
    return p, {b: v[i] + (v[i + 1] - v[i]) * f for b, v in data.items()}


rank, top = {}, None


def step(t):
    """Move every bar towards its place, so overtaking looks smooth."""
    global top
    p, v = values(t)
    order = sorted(v, key=lambda b: -v[b])
    for i, b in enumerate(order):
        goal = min(i, 12)
        rank[b] = goal if b not in rank else rank[b] + (goal - rank[b]) * 0.24
    m = v[order[0]]
    top = m if top is None else top + (m - top) * 0.12
    return p, v, order


def race_frame(p, v, order):
    im, d = canvas()
    scale = (XMAX - X0) / max(top, v[order[0]])
    for b in sorted(v, key=lambda b: -rank[b]):
        r = rank[b]
        if r > ROWS - 0.05 or v[b] <= 0:
            continue
        y = TOP + r * PITCH
        fade = min(1, max(0, (ROWS - 0.05 - r) / 0.8))
        x1 = X0 + max(8, v[b] * scale)
        d.rectangle([0, (y - 7) * K, W * K, (y + BAR + 7) * K], fill=BG)  # hides the row being overtaken
        d.rounded_rectangle([X0 * K, y * K, x1 * K, (y + BAR) * K], 6 * K, fill=mix(BG, LEAD.get(b, OTHER), fade))
        d.rectangle([X0 * K, y * K, (X0 + 7) * K, (y + BAR) * K], fill=mix(BG, LEAD.get(b, OTHER), fade))
        ink = mix(BG, INK, fade)
        text(d, X0 - 16, y + BAR / 2, b, 30 if len(b) < 18 else 28, 700, ink, 'rm')
        text(d, x1 + 12, y + BAR / 2, f'{round(v[b]):,}', 28, 700, ink, 'lm')
    d.rectangle([0, 0, W * K, (TOP - 14) * K], fill=BG)
    d.rectangle([0, (TOP + ROWS * PITCH - 6) * K, W * K, H * K], fill=BG)
    text(d, 60, 112, 'America’s most', 60, 800)
    text(d, 60, 178, 'popular dog breeds', 60, 800)
    text(d, 60, 226, 'New American Kennel Club registrations each year', 27, 500, MUTED)
    year = START + int(p + 0.5)
    text(d, 1020, 178, str(year), 132, 800, INK, 'rs')
    lead = max((b for b in data), key=lambda b: data[b][year - START])
    text(d, 60, 1168, f'No. 1 since {SINCE[lead]}: {lead}', 30, 700)
    if 1992 <= year <= 1993:
        text(d, 1020, 1168, '1992: the Shar-Pei’s first year', 26, 500, MUTED, 'rs')
    footer(im, d, ['Pedigree dogs registered with the AKC, not all dogs.',
                   'Data: AKC via Ghirlanda et al., figshare 715895.', 'pawlabs.org'])
    return im


def card_frame(t):
    im, d = canvas()
    text(d, 60, 112, 'And now?', 60, 800)
    text(d, 60, 172, 'The AKC’s top ten for 2025', 40, 700)
    text(d, 60, 218, 'Ranks only. We found no yearly counts after 2005.', 27, 500, MUTED)
    for i, b in enumerate(NOW):
        a = min(1, max(0, (t - 0.15 - (9 - i) * 0.17) / 0.3))
        if a <= 0:
            continue
        y = 262 + i * 90
        new = i == 0
        d.rounded_rectangle([60 * K, y * K, 1020 * K, (y + 76) * K], 10 * K, fill=mix(BG, (255, 255, 255) if new else TRACK, a))
        ink = mix(BG, BG if new else INK, a) if not new else mix((255, 255, 255), BG, a)
        text(d, 128, y + 39, str(i + 1), 40, 800, ink, 'rm')
        text(d, 156, y + 39, b, 38, 700, ink, 'lm')
    footer(im, d, ['Source: American Kennel Club, 2025 rankings.', 'Did yours make the list?', 'pawlabs.org'])
    return im


def frames():
    for n in range(round((RACE + CARD) * FPS)):
        t = n / FPS
        if t < RACE:
            yield t, race_frame, step(t)
        else:
            yield t, card_frame, (t - RACE,)


def shrink(im):
    return im.resize((W, H), Image.BOX)


if AT is not None:
    for t, draw, a in frames():
        if t >= AT:
            shrink(draw(*a)).save(OUT)
            break
    sys.exit()
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
for t, draw, a in frames():
    ff.stdin.write(shrink(draw(*a)).tobytes())
ff.stdin.close()
sys.exit(ff.wait())
