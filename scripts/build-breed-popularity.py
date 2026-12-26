#!/usr/bin/env python3
"""Build the data behind /guides/most-popular-dog-breeds-by-year.

    python3 scripts/build-breed-popularity.py [AKC.csv]

Reads the two files in docs/growth/video/ (sources are named in
scripts/video_breed_race.py) and writes src/data/breed-popularity.json and
public/data/most-popular-dog-breeds-by-year.csv. Given the original figshare
file, it also checks every top ten from 1970 to 2005 against it.
"""
import csv, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VID = ROOT / 'docs/growth/video'
counts = json.loads((VID / 'breed-race-data.json').read_text())
ranks = json.loads((VID / 'breed-race-ranks.json').read_text())
N = len(counts['Poodle'])
SLUG = {'German Shepherd': 'german-shepherd-dog', 'Chinese Shar-Pei': 'chinese-shar-pei'}
slug = lambda b: SLUG.get(b, b.lower().replace(' ', '-'))

years = []
for i in range(N):
    top = sorted(counts, key=lambda b: -counts[b][i])[:10]
    assert len({counts[b][i] for b in top}) == 10, f'tie in {1970 + i}'
    years.append({'year': 1970 + i, 'top': [{'breed': b, 'slug': slug(b), 'count': counts[b][i]} for b in top]})
for y in sorted(ranks, key=int):
    top = ranks[y]['top'][:10]
    assert len(set(top)) == 10
    years.append({'year': int(y), 'top': [{'breed': b, 'slug': slug(b)} for b in top]})
assert [y['year'] for y in years] == list(range(1970, 2026))

if len(sys.argv) > 1:
    rows = list(csv.reader(open(sys.argv[1], encoding='latin-1'), delimiter=';'))
    head = rows[0]
    # "-XX" rows repeat a breed's total, and "All Cockers" adds English Cockers to American ones.
    src = {r[0]: r for r in rows[1:] if not r[0].endswith('-XX') and r[0] != 'Spaniel (All Cockers)'}
    for y in years:
        if y['year'] > 2005:
            continue
        c = head.index(str(y['year']))
        val = lambda r: float(r[c].replace(',', '.')) if r[c].strip() not in ('', 'NA') else 0
        want = sorted((round(val(r)) for r in src.values()), reverse=True)[:10]
        got = [t['count'] for t in y['top']]
        assert want == got, (y['year'], want, got)
    print('1970-2005 match the source file')

FALLS = ['Poodle', 'Irish Setter', 'Doberman Pinscher', 'Cocker Spaniel', 'Rottweiler', 'Dalmatian']
series = [{'breed': b, 'slug': slug(b), 'counts': counts[b]} for b in FALLS]
out = {'firstYear': 1970, 'lastCountYear': 1970 + N - 1, 'years': years, 'series': series}
(ROOT / 'src/data/breed-popularity.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
with open(ROOT / 'public/data/most-popular-dog-breeds-by-year.csv', 'w', newline='') as f:
    w = csv.writer(f, lineterminator='\n')
    w.writerow(['year', 'rank', 'breed', 'akc_registrations'])
    for y in years:
        for n, t in enumerate(y['top'], 1):
            w.writerow([y['year'], n, t['breed'], t.get('count', '')])

# Facts quoted on the page.
first = lambda b: [y['year'] for y in years if y['top'][0]['breed'] == b]
for b in dict.fromkeys(y['top'][0]['breed'] for y in years):
    print('No. 1:', b, first(b)[0], first(b)[-1], len(first(b)))
always = set.intersection(*[{t['breed'] for t in y['top']} for y in years])
print('in every top ten:', sorted(always))
seen = {}
for y in years:
    for t in y['top']:
        seen.setdefault(t['breed'], []).append(y['year'])
for b, v in sorted(seen.items(), key=lambda x: -len(x[1])):
    print(f'{b}: {len(v)} years, {v[0]} to {v[-1]}')
for b in FALLS:
    v = counts[b]; m = max(v); print(b, 'peak', m, 1970 + v.index(m), '2006:', v[-1], f'{100 - 100 * v[-1] / m:.0f}% down')
