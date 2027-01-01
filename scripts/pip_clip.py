"""Puts our words and logo on a cartoon clip of Pip, the PawLabs dog.

    python3 scripts/pip_clip.py clip.mp4 logo.png Outfit.ttf words.json out.mp4
    ... --at=5 out.png     one frame only

words.json: {"lines": [{"from": 0, "to": 3, "big": "...", "small": "...", "y": 290, "logo": 1530}]}
Needs Pillow and ffmpeg, which the live server does not have: run it elsewhere.
The logo is on screen throughout. Words stay between y 285 and 1500, clear of a 4:5 crop and
of the apps' buttons; move them with "y" when they would cover Pip's face.
"""
import json, subprocess, sys, tempfile, os
from PIL import Image, ImageDraw, ImageFont

plain = [a for a in sys.argv[1:] if not a.startswith('--')]
opt = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--'))
CLIP, LOGO, FONT, WORDS, OUT = plain
W, H = 1080, 1920
DEEP, GREEN, LIME, WHITE = (9, 32, 25), (24, 80, 62), (198, 241, 53), (255, 255, 255)
plan = json.load(open(WORDS))


def font(size, weight):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([weight])
    return f


def wrap(s, f, wide):
    rows, row = [], ''
    for w in s.split():
        if row and f.getlength(row + ' ' + w) > wide:
            rows.append(row)
            row = w
        else:
            row = (row + ' ' + w).strip()
    return rows + [row]


def card(line):
    """A dark green panel with the tip, so it reads on any picture."""
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    fb, fs = font(line.get('size', 80), 800), font(46, 600)
    big = wrap(line['big'], fb, 840)
    small = wrap(line['small'], fs, 840) if line.get('small') else []
    lb, ls = round(line.get('size', 80) * 1.12), 58
    height = 44 + lb * len(big) + (16 + ls * len(small) if small else 0) + 36
    wide = max([fb.getlength(r) for r in big] + [fs.getlength(r) for r in small]) + 110
    x, y = (W - wide) / 2, line.get('y', 290)
    d.rounded_rectangle([x, y, x + wide, y + height], 44, fill=DEEP + (232,))
    yy = y + 44
    for i, r in enumerate(big):
        d.text((W / 2, yy + lb * 0.42), r, font=fb, fill=LIME if line.get('lime', len(big) - 1) == i else WHITE, anchor='mm')
        yy += lb
    yy += 16
    for r in small:
        d.text((W / 2, yy + ls * 0.4), r, font=fs, fill=WHITE, anchor='mm')
        yy += ls
    badge(im, line.get('logo', 1530))
    return im


def badge(im, y):
    logo = Image.open(LOGO).convert('RGBA')
    logo = logo.resize((round(58 * logo.width / logo.height), 58), Image.LANCZOS)
    w = logo.width + 56
    x = (W - w) // 2
    ImageDraw.Draw(im).rounded_rectangle([x, y, x + w, y + 96], 48, fill=GREEN + (235,))
    im.alpha_composite(logo, (x + 28, y + 19))


tmp = tempfile.mkdtemp()
inputs, chain = ['-i', CLIP], f'[0:v]scale={W}:{H}:flags=lanczos,setsar=1,fps=30[a0]'
for i, l in enumerate(plan['lines']):
    card(l).save(f'{tmp}/{i}.png')
    inputs += ['-loop', '1', '-i', f'{tmp}/{i}.png']
    chain += f";[{i + 1}:v]{f"fade=in:st={l['from']}:d=0.15:alpha=1" if l['from'] else 'null'}[c{i}];[a{i}][c{i}]overlay=shortest=1:enable='gte(t,{l['from']})*lt(t,{l['to']})'[a{i + 1}]"
last = f"[a{len(plan['lines'])}]"
if 'at' in opt:
    cmd = ['-map', last, '-ss', opt['at'], '-frames:v', '1', OUT]
else:
    cmd = ['-map', last, '-map', '0:a?', '-af', 'loudnorm=I=-15:TP=-1.5', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-ar', '48000', '-b:a', '160k', '-movflags', '+faststart', OUT]
sys.exit(subprocess.call(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', chain, *cmd]))
