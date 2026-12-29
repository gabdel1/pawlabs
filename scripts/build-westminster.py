#!/usr/bin/env python3
"""Build the data behind /guides/westminster-winners-by-breed.

    python3 -I scripts/build-westminster.py AKC.csv winners.txt

For each Westminster Best in Show winner since 1927: where its breed stood in the American
Kennel Club's registrations the year before, so the win itself cannot have moved it.

AKC.csv      registrations per breed, 1926 to 2005: https://doi.org/10.6084/m9.figshare.715895
winners.txt  the text of https://www.westminsterkennelclub.org/conformation-records/best-in-show-winners/

Ranks up to 1997, 1999 and 2004 are our own order of those counts. The rest are the AKC's published
ranks. Where both exist, ours is within three places for nearly every breed.
Writes src/data/westminster.json and public/data/westminster-winners-by-breed.csv.
"""
import collections, csv, json, re, statistics, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW, WINNERS = sys.argv[1:3]
# Rank in the year before the show, from the AKC's own lists (archived registration statistics
# pages for 1998 to 2012, akc.org full lists for 2013 to 2025). Keys are show years.
PUBLISHED = {1999: 47, 2001: 25, 2002: 7, 2003: 105, 2004: 46, 2006: 62, 2007: 26, 2008: 5, 2009: 145, 2010: 51, 2011: 141, 2012: 64,
             2013: 138, 2014: 96, 2015: 5, 2016: 11, 2017: 2, 2018: 46, 2019: 101, 2020: 6, 2021: 95, 2022: 50, 2023: 154, 2024: 5, 2025: 57, 2026: 15}
TERRIERS = {'Airedale Terrier', 'Bedlington Terrier', 'Bull Terrier', 'Smooth Fox Terrier', 'Wire Fox Terrier', 'Kerry Blue Terrier', 'Lakeland Terrier',
            'Norwich Terrier', 'Scottish Terrier', 'Sealyham Terrier', 'Skye Terrier', 'Welsh Terrier', 'West Highland White Terrier'}
OTHERS = ['Affenpinscher', 'Afghan Hound', 'Beagle', 'Bichon Frisé', 'Bloodhound', 'Boxer', 'Bulldog', 'Clumber Spaniel', 'Cocker Spaniel', 'Collie',
          'Doberman Pinscher', 'English Setter', 'English Springer Spaniel', 'German Shepherd Dog', 'German Shorthaired Pointer', 'Giant Schnauzer',
          'Irish Water Spaniel', 'Newfoundland', 'Old English Sheepdog', 'Papillon', 'Pekingese', 'Petit Basset Griffon Vendeen', 'Pointer', 'Pomeranian',
          'Poodle', 'Pug', 'Scottish Deerhound', 'Siberian Husky', 'Standard Schnauzer', 'Sussex Spaniel', 'Whippet', 'Yorkshire Terrier']
BREEDS = sorted([*TERRIERS, *OTHERS], key=len, reverse=True)

winners = {}
for line in Path(WINNERS).read_text().split('\n'):
    m = re.match(r'(\d{4}) (G?CH[A-Z.]*|Ch\.|Laund|Daro|Ferry) ?(.+)', line)
    if m:
        winners[int(m[1])] = min(((m[3].find(b), -len(b), b) for b in BREEDS if b in m[3]))[2].replace('Vendeen', 'Vendéen')
assert sorted(winners) == [y for y in range(1907, 2027) if y != 1923], 'a year is missing'

rows = list(csv.reader(open(RAW, encoding='latin-1'), delimiter=';'))
head, src = rows[0], {r[0]: r for r in rows[1:]}
# Sizes, colours and coats that repeat a breed's total.
SUBS = re.compile(r'-XX|^Poodle \(|^Spaniel \(Cocker\), |^English Toy Spaniel \((B|K)|^Manchester Terrier \(Toy')
IN_FILE = {'German Shepherd Dog': 'German Shepherd', 'Bichon Frisé': 'Bichon Frise', 'Wire Fox Terrier': 'Fox Terrier (Wire)', 'Cocker Spaniel': 'Spaniel (Cocker)'}


def ranking(year):
    def n(name):
        cell = src[name][head.index(str(year))].strip()
        return 0 if cell in ('', 'NA') else float(cell.replace(',', '.'))
    drop = {'Fox Terrier'} if year >= 1985 else {'Fox Terrier (Smooth)', 'Fox Terrier (Wire)'}  # one breed until 1985
    drop.add('Spaniel (All Cockers)' if n('Spaniel (Cocker)') else 'Spaniel (Cocker)')  # English and American together before 1946
    return {b: n(b) for b in src if n(b) and b not in drop and not SUBS.search(b)}


out = []
for show in range(1927, 2027):
    breed, before = winners[show], show - 1
    rank = PUBLISHED.get(show)
    if not rank:
        c = ranking(before)
        name = IN_FILE.get(breed, breed)
        if name not in c:
            name = {'Fox Terrier (Wire)': 'Fox Terrier', 'Spaniel (Cocker)': 'Spaniel (All Cockers)'}[name]
        rank = 1 + sum(v > c[name] for v in c.values())
    out.append({'year': show, 'breed': breed, 'rank': rank})

slug = lambda b: re.sub(r'[^a-z]+', '-', b.lower().replace('é', 'e'))
wins = collections.Counter(winners.values())
years = collections.defaultdict(list)
for y in sorted(winners):
    years[winners[y]].append(y)
breeds = [{'breed': b, 'slug': slug(b), 'wins': n, 'last': years[b][-1]} for b, n in sorted(wins.items(), key=lambda x: (-x[1], x[0]))]
data = {'shows': len(winners), 'terrierWins': sum(n for b, n in wins.items() if b in TERRIERS), 'winners': out, 'breeds': breeds}
(ROOT / 'src/data/westminster.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')
with open(ROOT / 'public/data/westminster-winners-by-breed.csv', 'w', newline='') as f:
    w = csv.writer(f, lineterminator='\n')
    w.writerow(['show_year', 'breed', 'breed_rank_year_before', 'rank_source'])
    for o in out:
        w.writerow([o['year'], o['breed'], o['rank'], 'AKC published rank' if o['year'] in PUBLISHED else 'order of AKC registrations'])

# Facts quoted on the page.
r = [o['rank'] for o in out]
print('shows', len(winners), 'breeds', len(wins), 'terriers', data['terrierWins'], 'top', breeds[:8])
print('last 100: No. 1', [o['year'] for o in out if o['rank'] == 1], '| top ten', sum(x <= 10 for x in r), '| 11-50', sum(10 < x <= 50 for x in r), '| 51-100', sum(50 < x <= 100 for x in r), '| over 100', sum(x > 100 for x in r), '| middle', statistics.median(r))
print('breeds counted in 1926', len(ranking(1926)), '| wins by year', {b: years[b] for b in ('Wire Fox Terrier', 'Doberman Pinscher')})
for a, b in ((1927, 1976), (1977, 2026)):
    s = [o['rank'] for o in out if a <= o['year'] <= b]
    print(a, b, 'top ten', sum(x <= 10 for x in s), 'over 100', sum(x > 100 for x in s), 'middle', statistics.median(s))
print('rarest', sorted(out, key=lambda o: -o['rank'])[:6]); print('top five', [(o['year'], o['breed'], o['rank']) for o in out if o['rank'] <= 5])
print('terrier wins by 25 years', {a: sum(winners[y] in TERRIERS for y in winners if a <= y < a + 25) for a in (1927, 1952, 1977, 2002)}, 'last', max(y for y in winners if winners[y] in TERRIERS))
fav = json.loads((ROOT / 'src/data/breed-popularity.json').read_text())['years'][-1]['top']
print('2025 top ten and wins', [(b['breed'], wins.get(b['breed'], wins.get(b['breed'] + ' Dog', 0))) for b in fav])
