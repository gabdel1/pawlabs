"""
Writes the files for our two Kaggle datasets from the site's own data.

    python3 scripts/build-kaggle-data.py

docs/growth/kaggle/noise-fear/  fear of fireworks and thunder by breed (Salonen et al. 2020, CC BY 4.0)
docs/growth/kaggle/city-dogs/   dogs by breed in Zurich (CC0) and New York (NYC Open Data)

Only data with a clear right to republish goes in. The popularity table (its source states no
licence) and the trait scores (converted from the AKC's) stay out.
"""
import csv, json, pathlib, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'docs/growth/kaggle'
load = lambda name: json.loads((ROOT / f'src/data/{name}.json').read_text())


def write(path, header, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f, lineterminator='\n')
        w.writerow(header)
        w.writerows(rows)
    print(path.relative_to(ROOT), len(rows), 'rows')


fire, thunder = load('firework-fear'), load('thunder-fear')
by_slug = {b['name']: b for b in thunder['breeds']}
assert set(by_slug) == {b['name'] for b in fire['breeds']}
rows = []
for f in fire['breeds']:
    t = by_slug[f['name']]
    assert f['dogs'] == t['dogs'], f['name']
    for d in (f, t):
        assert abs(100 * d['often'] / d['dogs'] - d['pct']) < 0.06, f['name']
    rows.append([f['name'], f['dogs']] + [d[k] for d in (f, t) for k in ('often', 'pct', 'low', 'high')])
write(OUT / 'noise-fear/dog_noise_fear_by_breed.csv',
      ['breed', 'dogs_surveyed'] + [f'{n}_{k}' for n in ('fireworks', 'thunder') for k in ('often_afraid', 'pct', 'pct_low', 'pct_high')], rows)
ages = [[f['label'], f['dogs'], f['often'], f['pct'], t['often'], t['pct']] for f, t in zip(fire['ages'], thunder['ages'])]
assert all(f['label'] == t['label'] and f['dogs'] == t['dogs'] for f, t in zip(fire['ages'], thunder['ages']))
write(OUT / 'noise-fear/dog_noise_fear_by_age.csv', ['age_group', 'dogs_surveyed', 'fireworks_often_afraid', 'fireworks_pct', 'thunder_often_afraid', 'thunder_pct'], ages)

c = load('city-dogs')
groups = [(b['name'], b['zurich'], b['newYork']) for b in c['breeds']] + [('Poodle crosses', c['zurich']['poodleCrosses'], c['newYork']['poodleCrosses'])]
rows = []
for name, zurich, new_york in groups:
    for year, total, dogs in zip(c['years'], c['zurich']['total'], zurich):
        rows.append(['Zurich', year, name, dogs, total, round(100 * dogs / total, 3)])
    ny = c['newYork']
    rows.append(['New York', ny['year'], name, new_york, ny['total'], round(100 * new_york / ny['total'], 3)])
write(OUT / 'city-dogs/city_dogs_by_breed.csv', ['city', 'year', 'breed', 'dogs', 'all_dogs_in_city', 'pct_of_city_dogs'], rows)
shutil.copy(ROOT / 'public/data/count-city-dogs.py', OUT / 'city-dogs/count_city_dogs.py')
print('all dogs:', fire['allDogs'], thunder['allDogs'], 'mixed:', fire['mixed'], thunder['mixed'])
