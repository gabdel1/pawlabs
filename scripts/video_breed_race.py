"""Animated bar chart: the AKC's ten most registered breeds each year from 1970.

Bars show counts up to 2006, the last year for which full counts were found. After that only the
AKC's rankings are known, so the bars become a ladder of equal rows.

    cd docs/growth/video && python3 ../../../scripts/video_breed_race.py breed-race-data.json breed-race-ranks.json logo.png Outfit.ttf out.mp4
    ... out.png --at=12.5   one frame only

Needs Pillow and ffmpeg, which the live server does not have: run it elsewhere.
logo.png is lockupSvg('white') from src/lib/brand-mark.ts; Outfit.ttf is the variable font.

Data: {breed: [yearly counts from 1970]} from doi.org/10.6084/m9.figshare.715895,
and 2006 from the AKC's own page, archived at
web.archive.org/web/20080101130116/http://www.akc.org/reg/dogreg_stats_2006.cfm
Ranks: {year: {"top": [breeds in order], "sources": [...]}}
"""
import json, subprocess, sys
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont

DATA, RANKS, LOGO, FONT, OUT = sys.argv[1:6]
AT = next((float(a[5:]) for a in sys.argv[6:] if a.startswith('--at=')), None)
W, H, FPS, K = 1080, 1350, 30, 2
START, HOLD, STEP, TAIL = 1970, 1.6, 0.95, 1.2
HOLD2, STEP2, TAIL2 = 2.6, 1.0, 4.5
BG, INK, MUTED, TRACK = (15, 51, 39), (255, 255, 255), (178, 214, 200), (28, 74, 58)
LEAD = {'Poodle': (209, 85, 154), 'Cocker Spaniel': (74, 144, 226), 'Labrador Retriever': (192, 138, 18)}
OTHER = (86, 140, 119)
SINCE = {'Poodle': 1960, 'Cocker Spaniel': 1983, 'Labrador Retriever': 1991}
data = json.load(open(DATA))
N = len(next(iter(data.values())))
RACE = HOLD + STEP * (N - 1) + TAIL
ladder = {int(y): v['top'][:10] for y, v in json.load(open(RANKS)).items() if int(y) >= START + N}
YEARS = sorted(ladder)
LADDER = HOLD2 + STEP2 * (len(YEARS) - 1) + TAIL2
assert all(len(set(ladder[y])) == 10 for y in YEARS)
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
                   'Data: AKC; to 2005 via Ghirlanda et al., figshare 715895.', 'pawlabs.org'])
    return im


place = {}


def ladder_step(t):
    y = YEARS[min(max(int((t - HOLD2) / STEP2 + 1), 0), len(YEARS) - 1)]
    now = {b: i for i, b in enumerate(ladder[y])}
    for b in set(place) | set(now):
        goal = now.get(b, 11.5)
        # the first rows start where the bars stopped, a breed new to the ten climbs in from below
        place[b] = place[b] + (goal - place[b]) * 0.2 if b in place else goal if t < 0.05 else 11.5
    return y, t


def ladder_frame(y, t):
    im, d = canvas()
    for b in sorted(place, key=lambda b: -place[b]):
        r = place[b]
        fade = min(1, max(0, (ROWS - 0.05 - r) / 0.8)) * min(1, t / 0.5)
        if fade <= 0:
            continue
        top_y = TOP + r * PITCH
        bulldog = b == 'French Bulldog'
        d.rectangle([0, (top_y - 7) * K, W * K, (top_y + BAR + 7) * K], fill=BG)
        d.rounded_rectangle([130 * K, top_y * K, 1020 * K, (top_y + BAR) * K], 6 * K,
                            fill=mix(BG, INK if bulldog else LEAD.get(b, OTHER), fade))
        text(d, 158, top_y + BAR / 2, b, 34, 700, mix(INK if bulldog else BG, BG if bulldog else INK, fade), 'lm')
    d.rectangle([0, 0, W * K, (TOP - 14) * K], fill=BG)
    d.rectangle([0, (TOP + ROWS * PITCH - 6) * K, W * K, H * K], fill=BG)
    for i in range(ROWS):
        text(d, 104, TOP + i * PITCH + BAR / 2, str(i + 1), 40, 800, MUTED, 'rm')
    text(d, 60, 112, 'America’s most', 60, 800)
    text(d, 60, 178, 'popular dog breeds', 60, 800)
    text(d, 60, 226, 'From here, AKC rankings only', 27, 500, MUTED)
    text(d, 1020, 178, str(y), 132, 800, INK, 'rs')
    first = ladder[y][0]
    since = y
    while since - 1 in ladder and ladder[since - 1][0] == first:
        since -= 1
    if since == YEARS[0]:
        since = SINCE[first]
    text(d, 60, 1168, f'No. 1 since {since}: {first}', 30, 700)
    if t > LADDER - TAIL2 + 0.8:
        text(d, 1020, 1168, 'Is yours on the list?', 30, 700, INK, 'rs')
    footer(im, d, ['Pedigree dogs registered with the AKC, not all dogs.',
                   'Rankings: AKC. We found no full counts after 2006.', 'pawlabs.org'])
    return im


def frames():
    for n in range(round((RACE + LADDER) * FPS)):
        t = n / FPS
        if t < RACE:
            yield t, race_frame, step(t)
        else:
            yield t, ladder_frame, ladder_step(t - RACE)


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
