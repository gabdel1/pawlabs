#!/usr/bin/env python3
"""Count dog breeds in the registers of Zurich and New York.

Standard library only. Downloads both open datasets, then writes
city-dogs.json and city-dogs.csv to the folder you run it in:

    python3 count-city-dogs.py

Sources
  Zurich    Hundebestaende der Stadt Zuerich, seit 2014 (CC0)
            https://data.stadt-zuerich.ch/dataset/sid_stapo_hundebestand_od1001
  New York  NYC Dog Licensing Dataset, NYC Open Data
            https://data.cityofnewyork.us/d/nu7n-tubp

Rules
  1. A dog counts for a breed only if no second breed is recorded (Zurich) and
     the label is not a crossbreed (New York).
  2. Zurich renamed many breeds when it changed systems in 2025, so old and new
     names are added together (GROUPS below).
  3. Zurich's "Pudelpointer" is counted as Poodle when the register also calls
     the dog small. A real Pudelpointer is a large gun dog.
  4. New York lists licences, not dogs. Records with the same name, birth year,
     breed and postcode count once.

Written for https://pawlabs.org/guides/zurich-and-new-york-dogs
You may reuse this file under CC BY 4.0.
"""
import collections
import csv
import io
import json
import re
import urllib.parse
import urllib.request

ZURICH = "https://data.stadt-zuerich.ch/dataset/sid_stapo_hundebestand_od1001/download/KUL100OD1001.csv"
NEW_YORK = "https://data.cityofnewyork.us/resource/nu7n-tubp.csv"
NEW_YORK_YEAR = "2026"
YEARS = [str(y) for y in range(2014, 2026)]

# name, slug of the profile on pawlabs.org, Zurich names, New York names
GROUPS = [
    ("Poodle (all sizes)", "poodle", r"(Toy|Zwerg|Klein|Mittel|Gross|Mini|Königs)pudel", r"(French )?Poodle(, (Toy|Miniature|Standard))?"),
    ("Dachshund (all types)", "dachshund", r"(Standard|Zwerg|Kaninchen)?[Dd]achshund|Teckel|.*[Dd]ackel", r"Dachshund(?! Crossbreed).*"),
    ("Pomeranian and small spitz", "pomeranian", r"Deutscher (Zwergspitz/Pomeranian|Kleinspitz|Mittelspitz)|Spitz", r"Pomeranian"),
    ("Lagotto Romagnolo", "lagotto-romagnolo", r"Lagotto Romagnolo|Wasserhund der Romagna", r"Lagotto Romagnolo"),
    ("Labrador Retriever", "labrador-retriever", r"Labrador Retriever", r"Labrador Retriever"),
    ("Golden Retriever", "golden-retriever", r"Golden Retriever", r"Golden Retriever"),
    ("French Bulldog", "french-bulldog", r"Französische Bulldogge", r"French Bulldog"),
    ("Chihuahua", "chihuahua", r"Chihuahua", r"Chihuahua( Long Haired)?"),
    ("Maltese", "maltese", r"Malteser", r"Maltese"),
    ("Yorkshire Terrier", "yorkshire-terrier", r"Yorkshire Terrier", r"Yorkshire Terrier"),
    ("Shih Tzu", "shih-tzu", r"Shih Tzu", r"Shih Tzu"),
    ("Havanese", "havanese", r"Havaneser", r"Havanese"),
    ("Jack Russell Terrier", "jack-russell-terrier", r"Jack Russell Terrier", r"Jack Russell Terrier"),
    ("Pug", "pug", r"Mops", r"Pug"),
    ("Border Collie", "border-collie", r"Border Collie", r"Border Collie"),
    ("Beagle", "beagle", r"Beagle", r"Beagle"),
    ("Shiba Inu", "shiba-inu", r"Shiba( Inu)?", r"Shiba Inu"),
    ("Cavalier King Charles Spaniel", "cavalier-king-charles-spaniel", r"Cavalier King Charles Spaniel", r"Cavalier King Charles Spaniel"),
    ("Husky", "siberian-husky", r"Husky|Sibirischer Husky|Siberian Husky", r"Siberian Husky"),
    ("Vizsla", "vizsla", r"Magyar Viszla|(Kurz|Draht)haariger Ungarischer Vorstehhund", r"(Wirehaired )?Vizsla"),
    ("Whippet", "whippet", r"Whippet", r"Whippet"),
    ("West Highland White Terrier", "west-highland-white-terrier", r"West Highland White Terrier", r"West High(land)? White Terrier"),
    ("Cairn Terrier", "cairn-terrier", r"Cairn Terrier", r"Cairn Terrier"),
    ("Pekingese", "pekingese", r"Pekingese", r"Pekingese"),
]
ANY_POODLE = re.compile(r"(Toy|Zwerg|Klein|Mittel|Gross|Mini|Königs)pudel|Pudelpointer|.*doodle.*")


def rows(url):
    with urllib.request.urlopen(url, timeout=300) as r:
        return csv.DictReader(io.StringIO(r.read().decode("utf-8-sig")))


def zurich():
    total, one, mixes, second = (collections.Counter() for _ in range(4))
    breeds = {g[0]: collections.Counter() for g in GROUPS}
    names = [(g[0], re.compile(g[2])) for g in GROUPS]
    for r in rows(ZURICH):
        year, n = r["StichtagDatJahr"], int(r["AnzHunde"])
        first, other = r["Rasse1Text"].strip(), r["Rasse2Text"].strip()
        small = r["Rassetyp1Cd"] == "K"
        total[year] += n
        if other:
            second[year] += n
            if ANY_POODLE.fullmatch(first) or ANY_POODLE.fullmatch(other):
                mixes[year] += n
            continue
        if re.fullmatch(r".*doodle.*", first, re.I):
            mixes[year] += n
            continue
        one[year] += n
        if first == "Pudelpointer" and small:
            first = "Kleinpudel"
        for name, pattern in names:
            if pattern.fullmatch(first):
                breeds[name][year] += n
                break
    return total, second, mixes, breeds


def new_york():
    seen = {}
    size, offset = 50000, 0
    while True:
        q = urllib.parse.urlencode({
            "$select": "animalname,animalbirth,breedname,zipcode",
            "$where": f"extract_year='{NEW_YORK_YEAR}'", "$order": ":id", "$limit": size, "$offset": offset})
        page = list(rows(f"{NEW_YORK}?{q}"))
        for r in page:
            seen[(r["animalname"], r["animalbirth"], r["breedname"], r["zipcode"])] = r["breedname"].strip()
        if len(page) < size:
            break
        offset += size
    labels = collections.Counter(seen.values())
    names = [(g[0], re.compile(g[3])) for g in GROUPS]
    breeds = {n: sum(v for k, v in labels.items() if p.fullmatch(k)) for n, p in names}
    crosses = sum(v for k, v in labels.items() if re.search(r"doodle|Poodle Crossbreed|Cockapoo|Cavapoo|Maltipoo|Schnoodle|Shihpoo|Yorkipoo|Peekapoo", k, re.I))
    pit = sum(v for k, v in labels.items() if re.search(r"Pit Bull|Staffordshire|American Bully", k))
    return len(seen), breeds, crosses, pit, labels


if __name__ == "__main__":
    total, second, mixes, z = zurich()
    ny_total, ny, ny_crosses, ny_pit, labels = new_york()
    out = {
        "zurich": {"total": [total[y] for y in YEARS], "secondBreed": [second[y] for y in YEARS], "poodleCrosses": [mixes[y] for y in YEARS]},
        "newYork": {"year": int(NEW_YORK_YEAR), "total": ny_total, "poodleCrosses": ny_crosses, "pitBullTypes": ny_pit, "unknown": labels["Unknown"]},
        "years": [int(y) for y in YEARS],
        "breeds": [{"name": g[0], "slug": g[1], "zurich": [z[g[0]][y] for y in YEARS], "newYork": ny[g[0]]} for g in GROUPS],
    }
    with open("city-dogs.json", "w") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    with open("city-dogs.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["breed"] + [f"zurich_{y}" for y in YEARS] + [f"new_york_{NEW_YORK_YEAR}"])
        w.writerow(["All dogs"] + [total[y] for y in YEARS] + [ny_total])
        w.writerow(["Poodle crosses"] + [mixes[y] for y in YEARS] + [ny_crosses])
        for b in out["breeds"]:
            w.writerow([b["name"]] + b["zurich"] + [b["newYork"]])
