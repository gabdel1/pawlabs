# Breed profile upgrades

Written 2026-12-12. Google has crawled 125 of the 201 breed profiles and chosen not
to index them (`indexing-queue.md`). Every one of the 20 below was last edited on
2026-10-25, before the calculators and the corgi comparison were checked against
published sources, and those checks found real errors (the Cardigan was an inch
short). Indexing requests alone have not been enough, so the nightly job now writes
three comparisons a week instead of seven, and that time goes here.

Work down the table. A profile is done when every step below is true; put the date
in the last column and add a line to `CHANGELOG.md`.

## What an upgrade means

1. **Numbers from a source.** Height and weight from the AKC standard (or the Kennel
   Club or FCI one where the AKC is silent); lifespan fields from the AKC,
   or the breed club where it gives its own range, so tables compare like with like;
   study medians go in the article. If a source gives only a limit or one figure, leave
   the other end empty or repeat the figure; never invent a range. Fix the CMS fields, the article and
   `src/data/faqs/<slug>.json` together, so they agree.
2. **Nothing unsupported.** Remove claims no source backs: what "owners report",
   exact exercise minutes, health percentages without a study. `scan-first-person`
   already blocks first-person experience.
3. **Answer the search first.** Check the page's queries in Search Console and the
   look-alike breeds people confuse it with; the opening paragraph should answer the
   most common one.
4. **Sources at the end**, linked, as on the corgi comparison.
5. **Redraw the share card** if a size, life span or group changed:
   `npx tsx scripts/generate-breed-og-cards.ts --force --only=<slug>`, and commit it.
   Pins redraw themselves on the next build.
6. **Rebuild and check** with the deploy recipe in `COMMANDS.md`, then leave the URL
   for the daily indexing-request task. Do not request indexing from here.

## Order

Highest search interest first, using the seed scores in `data/search-demand.json`
(an estimate, not measured volume), then alphabetically.

| # | Profile | Interest | Upgraded |
|---|---|---|---|
| 1 | [cairn-terrier](https://pawlabs.org/breeds/cairn-terrier) | 95 | 2026-12-12 |
| 2 | [chesapeake-bay-retriever](https://pawlabs.org/breeds/chesapeake-bay-retriever) | 95 | 2026-12-12 |
| 3 | [collie](https://pawlabs.org/breeds/collie) | 95 | 2026-12-13 |
| 4 | [akita](https://pawlabs.org/breeds/akita) | 85 | 2026-12-13 |
| 5 | [beagle](https://pawlabs.org/breeds/beagle) | 85 | 2026-12-13 |
| 6 | [border-collie](https://pawlabs.org/breeds/border-collie) | 85 | 2026-12-13 |
| 7 | [boston-terrier](https://pawlabs.org/breeds/boston-terrier) | 85 | 2026-12-13 |
| 8 | [boxer](https://pawlabs.org/breeds/boxer) | 85 | 2026-12-13 |
| 9 | [bulldog](https://pawlabs.org/breeds/bulldog) | 85 | 2026-12-13 |
| 10 | [chihuahua](https://pawlabs.org/breeds/chihuahua) | 85 | 2026-12-13 |
| 11 | [doberman-pinscher](https://pawlabs.org/breeds/doberman-pinscher) | 85 | 2026-12-13 |
| 12 | [french-bulldog](https://pawlabs.org/breeds/french-bulldog) | 85 | 2026-12-13 |
| 13 | [german-shepherd-dog](https://pawlabs.org/breeds/german-shepherd-dog) | 85 | 2026-12-13 |
| 14 | [golden-retriever](https://pawlabs.org/breeds/golden-retriever) | 85 | 2026-12-13 |
| 15 | [great-dane](https://pawlabs.org/breeds/great-dane) | 85 | 2026-12-13 |
| 16 | [havanese](https://pawlabs.org/breeds/havanese) | 85 | 2026-12-13 |
| 17 | [mastiff](https://pawlabs.org/breeds/mastiff) | 85 | 2026-12-13 |
| 18 | [miniature-schnauzer](https://pawlabs.org/breeds/miniature-schnauzer) | 85 | 2026-12-13 |
| 19 | [pembroke-welsh-corgi](https://pawlabs.org/breeds/pembroke-welsh-corgi) | 85 | 2026-12-13 |
| 20 | [pomeranian](https://pawlabs.org/breeds/pomeranian) | 85 | 2026-12-13 |

When these are done, take the next ones from `indexing-queue.md` in the same order,
and compare the indexed count in Search Console with the 205 pages of 2026-12-07.

## Second batch

Added 2026-12-15: the next 20 from `indexing-queue.md`, in the same order (search
interest, then alphabetical), skipping the 20 above.

| # | Profile | Interest | Upgraded |
|---|---|---|---|
| 21 | [shiba-inu](https://pawlabs.org/breeds/shiba-inu) | 85 | 2026-12-15 |
| 22 | [shih-tzu](https://pawlabs.org/breeds/shih-tzu) | 85 | 2026-12-15 |
| 23 | [siberian-husky](https://pawlabs.org/breeds/siberian-husky) | 85 | 2026-12-15 |
| 24 | [yorkshire-terrier](https://pawlabs.org/breeds/yorkshire-terrier) | 85 | 2026-12-15 |
| 25 | [american-english-coonhound](https://pawlabs.org/breeds/american-english-coonhound) | 55 | 2026-12-15 |
| 26 | [boykin-spaniel](https://pawlabs.org/breeds/boykin-spaniel) | 55 | 2026-12-15 |
| 27 | [swedish-vallhund](https://pawlabs.org/breeds/swedish-vallhund) | 55 | 2026-12-15 |
| 28 | [afghan-hound](https://pawlabs.org/breeds/afghan-hound) | 45 | 2026-12-15 |
| 29 | [airedale-terrier](https://pawlabs.org/breeds/airedale-terrier) | 45 | 2026-12-15 |
| 30 | [alaskan-malamute](https://pawlabs.org/breeds/alaskan-malamute) | 45 | 2026-12-15 |
| 31 | [basenji](https://pawlabs.org/breeds/basenji) | 45 | 2026-12-15 |
| 32 | [basset-hound](https://pawlabs.org/breeds/basset-hound) | 45 | 2026-12-15 |
| 33 | [bichon-frise](https://pawlabs.org/breeds/bichon-frise) | 45 | 2026-12-15 |
| 34 | [bloodhound](https://pawlabs.org/breeds/bloodhound) | 45 | 2026-12-15 |
| 35 | [border-terrier](https://pawlabs.org/breeds/border-terrier) | 45 | 2026-12-15 |
| 36 | [bull-terrier](https://pawlabs.org/breeds/bull-terrier) | 45 | 2026-12-15 |
| 37 | [bullmastiff](https://pawlabs.org/breeds/bullmastiff) | 45 | 2026-12-15 |
| 38 | [cardigan-welsh-corgi](https://pawlabs.org/breeds/cardigan-welsh-corgi) | 45 | 2026-12-15 |
| 39 | [chinese-shar-pei](https://pawlabs.org/breeds/chinese-shar-pei) | 45 | 2026-12-15 |
| 40 | [chow-chow](https://pawlabs.org/breeds/chow-chow) | 45 | 2026-12-15 |

## Third batch

Added 2026-12-15, after the second batch was finished. The 20 breeds with the
highest search interest still on their old profiles (same order as above:
interest, then alphabetical).

| # | Profile | Interest | Upgraded |
|---|---|---|---|
| 41 | [german-shorthaired-pointer](https://pawlabs.org/breeds/german-shorthaired-pointer) | 95 | 2026-12-16 |
| 42 | [jack-russell-terrier](https://pawlabs.org/breeds/jack-russell-terrier) | 95 | 2026-12-16 |
| 43 | [komondor](https://pawlabs.org/breeds/komondor) | 95 | 2026-12-16 |
| 44 | [australian-shepherd](https://pawlabs.org/breeds/australian-shepherd) | 85 | 2026-12-16 |
| 45 | [belgian-malinois](https://pawlabs.org/breeds/belgian-malinois) | 85 | 2026-12-16 |
| 46 | [bernese-mountain-dog](https://pawlabs.org/breeds/bernese-mountain-dog) | 85 | 2026-12-16 |
| 47 | [cane-corso](https://pawlabs.org/breeds/cane-corso) | 85 | 2026-12-16 |
| 48 | [cavalier-king-charles-spaniel](https://pawlabs.org/breeds/cavalier-king-charles-spaniel) | 85 | 2026-12-16 |
| 49 | [dachshund](https://pawlabs.org/breeds/dachshund) | 85 | 2026-12-16 |
| 50 | [labrador-retriever](https://pawlabs.org/breeds/labrador-retriever) | 85 | 2026-12-16 |
| 51 | [poodle](https://pawlabs.org/breeds/poodle) | 85 | 2026-12-16 |
| 52 | [pug](https://pawlabs.org/breeds/pug) | 85 | 2026-12-16 |
| 53 | [rottweiler](https://pawlabs.org/breeds/rottweiler) | 85 | 2026-12-16 |
| 54 | [bracco-italiano](https://pawlabs.org/breeds/bracco-italiano) | 55 | 2026-12-16 |
| 55 | [lagotto-romagnolo](https://pawlabs.org/breeds/lagotto-romagnolo) | 55 | 2026-12-16 |
| 56 | [redbone-coonhound](https://pawlabs.org/breeds/redbone-coonhound) | 55 | 2026-12-16 |
| 57 | [american-staffordshire-terrier](https://pawlabs.org/breeds/american-staffordshire-terrier) | 45 | 2026-12-16 |
| 58 | [anatolian-shepherd-dog](https://pawlabs.org/breeds/anatolian-shepherd-dog) | 45 | 2026-12-16 |
| 59 | [australian-cattle-dog](https://pawlabs.org/breeds/australian-cattle-dog) | 45 | 2026-12-16 |
| 60 | [bedlington-terrier](https://pawlabs.org/breeds/bedlington-terrier) | 45 | 2026-12-16 |

## Fourth batch

Added 2026-12-16, after the third batch was finished. The next 20 breeds still on
their old profiles, in the same order (search interest, then alphabetical). All 20
share the same seed score, so the order within the batch is alphabetical.

| # | Profile | Interest | Upgraded |
|---|---|---|---|
| 61 | [belgian-sheepdog](https://pawlabs.org/breeds/belgian-sheepdog) | 45 | 2026-12-16 |
| 62 | [belgian-tervuren](https://pawlabs.org/breeds/belgian-tervuren) | 45 | 2026-12-16 |
| 63 | [brittany-spaniel](https://pawlabs.org/breeds/brittany-spaniel) | 45 | 2026-12-16 |
| 64 | [cocker-spaniel](https://pawlabs.org/breeds/cocker-spaniel) | 45 | 2026-12-16 |
| 65 | [curly-coated-retriever](https://pawlabs.org/breeds/curly-coated-retriever) | 45 | 2026-12-16 |
| 66 | [dalmatian](https://pawlabs.org/breeds/dalmatian) | 45 | 2026-12-16 |
| 67 | [english-setter](https://pawlabs.org/breeds/english-setter) | 45 | 2026-12-16 |
| 68 | [english-springer-spaniel](https://pawlabs.org/breeds/english-springer-spaniel) | 45 | 2026-12-16 |
| 69 | [english-toy-spaniel](https://pawlabs.org/breeds/english-toy-spaniel) | 45 | 2026-12-16 |
| 70 | [finnish-spitz](https://pawlabs.org/breeds/finnish-spitz) | 45 | 2026-12-16 |
| 71 | [flat-coated-retriever](https://pawlabs.org/breeds/flat-coated-retriever) | 45 | 2026-12-16 |
| 72 | [german-pinscher](https://pawlabs.org/breeds/german-pinscher) | 45 | 2026-12-16 |
| 73 | [giant-schnauzer](https://pawlabs.org/breeds/giant-schnauzer) | 45 | 2026-12-16 |
| 74 | [gordon-setter](https://pawlabs.org/breeds/gordon-setter) | 45 | 2026-12-16 |
| 75 | [great-pyrenees](https://pawlabs.org/breeds/great-pyrenees) | 45 | 2026-12-16 |
| 76 | [greyhound](https://pawlabs.org/breeds/greyhound) | 45 | 2026-12-16 |
| 77 | [irish-setter](https://pawlabs.org/breeds/irish-setter) | 45 | 2026-12-16 |
| 78 | [irish-wolfhound](https://pawlabs.org/breeds/irish-wolfhound) | 45 | 2026-12-16 |
| 79 | [japanese-chin](https://pawlabs.org/breeds/japanese-chin) | 45 | 2026-12-16 |
| 80 | [keeshond](https://pawlabs.org/breeds/keeshond) | 45 | 2026-12-16 |

## Fifth batch

Added 2026-12-16, after the fourth batch was finished. The last 25 breeds in
`data/search-demand.json` still on their old profiles. All share the same seed
score, so the order is alphabetical. Breeds not in that file come after these.

| # | Profile | Interest | Upgraded |
|---|---|---|---|
| 81 | [leonberger](https://pawlabs.org/breeds/leonberger) | 45 | 2026-12-16 |
| 82 | [lhasa-apso](https://pawlabs.org/breeds/lhasa-apso) | 45 | 2026-12-16 |
| 83 | [maltese](https://pawlabs.org/breeds/maltese) | 45 | 2026-12-16 |
| 84 | [miniature-pinscher](https://pawlabs.org/breeds/miniature-pinscher) | 45 | 2026-12-16 |
| 85 | [newfoundland](https://pawlabs.org/breeds/newfoundland) | 45 | 2026-12-16 |
| 86 | [norwegian-elkhound](https://pawlabs.org/breeds/norwegian-elkhound) | 45 | 2026-12-16 |
| 87 | [nova-scotia-duck-tolling-retriever](https://pawlabs.org/breeds/nova-scotia-duck-tolling-retriever) | 45 | 2026-12-16 |
| 88 | [old-english-sheepdog](https://pawlabs.org/breeds/old-english-sheepdog) | 45 | 2026-12-16 |
| 89 | [papillon](https://pawlabs.org/breeds/papillon) | 45 | 2026-12-16 |
| 90 | [pekingese](https://pawlabs.org/breeds/pekingese) | 45 | 2026-12-16 |
| 91 | [portuguese-water-dog](https://pawlabs.org/breeds/portuguese-water-dog) | 45 | 2026-12-16 |
| 92 | [rhodesian-ridgeback](https://pawlabs.org/breeds/rhodesian-ridgeback) | 45 | 2026-12-16 |
| 93 | [saint-bernard](https://pawlabs.org/breeds/saint-bernard) | 45 | 2026-12-16 |
| 94 | [samoyed](https://pawlabs.org/breeds/samoyed) | 45 | 2026-12-16 |
| 95 | [schipperke](https://pawlabs.org/breeds/schipperke) | 45 | 2026-12-16 |
| 96 | [scottish-deerhound](https://pawlabs.org/breeds/scottish-deerhound) | 45 | 2026-12-16 |
| 97 | [scottish-terrier](https://pawlabs.org/breeds/scottish-terrier) | 45 | 2026-12-16 |
| 98 | [shetland-sheepdog](https://pawlabs.org/breeds/shetland-sheepdog) | 45 | 2026-12-16 |
| 99 | [soft-coated-wheaten-terrier](https://pawlabs.org/breeds/soft-coated-wheaten-terrier) | 45 | 2026-12-16 |
| 100 | [staffordshire-bull-terrier](https://pawlabs.org/breeds/staffordshire-bull-terrier) | 45 | 2026-12-16 |
| 101 | [standard-schnauzer](https://pawlabs.org/breeds/standard-schnauzer) | 45 | 2026-12-16 |
| 102 | [vizsla](https://pawlabs.org/breeds/vizsla) | 45 | 2026-12-16 |
| 103 | [weimaraner](https://pawlabs.org/breeds/weimaraner) | 45 | 2026-12-16 |
| 104 | [west-highland-white-terrier](https://pawlabs.org/breeds/west-highland-white-terrier) | 45 | 2026-12-16 |
| 105 | [whippet](https://pawlabs.org/breeds/whippet) | 45 | 2026-12-16 |

## Sixth batch

Added 2026-12-16, after the fifth batch. None of the remaining profiles is in
`data/search-demand.json`, so these are taken by AKC popularity instead (2025
rank from each breed's AKC page, in brackets). Interest is shown as "–".

| # | Profile | Interest | Upgraded |
|---|---|---|---|
| 106 | [miniature-american-shepherd](https://pawlabs.org/breeds/miniature-american-shepherd) (AKC 28) | – | 2026-12-16 |
| 107 | [wirehaired-pointing-griffon](https://pawlabs.org/breeds/wirehaired-pointing-griffon) (AKC 51) | – | 2026-12-16 |
| 108 | [italian-greyhound](https://pawlabs.org/breeds/italian-greyhound) (AKC 53) | – | 2026-12-16 |
| 109 | [german-wirehaired-pointer](https://pawlabs.org/breeds/german-wirehaired-pointer) (AKC 58) | – | 2026-12-16 |
| 110 | [dogue-de-bordeaux](https://pawlabs.org/breeds/dogue-de-bordeaux) | – | 2026-12-16 |
| 111 | [coton-de-tulear](https://pawlabs.org/breeds/coton-de-tulear) (AKC 79) | – | 2026-12-16 |
| 112 | [chinese-crested](https://pawlabs.org/breeds/chinese-crested) (AKC 72) | – | 2026-12-16 |
| 113 | [great-swiss-mountain-dog](https://pawlabs.org/breeds/great-swiss-mountain-dog) (AKC 71) | – | 2026-12-16 |
| 114 | [bouvier-des-flandres](https://pawlabs.org/breeds/bouvier-des-flandres) (AKC 100) | – | 2026-12-16 |
| 115 | [rat-terrier](https://pawlabs.org/breeds/rat-terrier) | – | 2026-12-16 |
| 116 | [borzoi](https://pawlabs.org/breeds/borzoi) (AKC 99) | – | 2026-12-16 |
| 117 | [brussels-griffon](https://pawlabs.org/breeds/brussels-griffon) (AKC 82) | – | 2026-12-16 |
| 118 | [xoloitzcuintli](https://pawlabs.org/breeds/xoloitzcuintli) | – | 2026-12-16 |
| 119 | [silky-terrier](https://pawlabs.org/breeds/silky-terrier) | – | 2026-12-16 |
| 120 | [tibetan-terrier](https://pawlabs.org/breeds/tibetan-terrier) (AKC 118) | – | 2026-12-16 |
| 121 | [spanish-water-dog](https://pawlabs.org/breeds/spanish-water-dog) (AKC 167) | – | 2026-12-16 |
| 122 | [parson-russell-terrier](https://pawlabs.org/breeds/parson-russell-terrier) (AKC 121) | – | 2026-12-16 |
| 123 | [wire-fox-terrier](https://pawlabs.org/breeds/wire-fox-terrier) (AKC 107) | – | 2026-12-16 |
| 124 | [pointer](https://pawlabs.org/breeds/pointer) (AKC 111) | – | 2026-12-16 |
| 125 | [bearded-collie](https://pawlabs.org/breeds/bearded-collie) (AKC 140) | – | 2026-12-16 |
| 126 | [boerboel](https://pawlabs.org/breeds/boerboel) (AKC 112) | – | 2026-12-16 |
| 127 | [saluki](https://pawlabs.org/breeds/saluki) (AKC 135) | – | 2026-12-16 |
| 128 | [dogo-argentino](https://pawlabs.org/breeds/dogo-argentino) (AKC 101) | – | 2026-12-16 |
| 129 | [american-eskimo-dog](https://pawlabs.org/breeds/american-eskimo-dog) (AKC 124) | – | 2026-12-16 |
| 130 | [tibetan-spaniel](https://pawlabs.org/breeds/tibetan-spaniel) (AKC 122) | – | 2026-12-16 |
| 131 | [irish-terrier](https://pawlabs.org/breeds/irish-terrier) (AKC 149) | – | 2026-12-16 |
| 132 | [black-russian-terrier](https://pawlabs.org/breeds/black-russian-terrier) (AKC 154) | – | 2026-12-16 |
| 133 | [affenpinscher](https://pawlabs.org/breeds/affenpinscher) (AKC 153) | – | 2026-12-16 |
| 134 | [briard](https://pawlabs.org/breeds/briard) (AKC 172) | – | 2026-12-16 |
| 135 | [beauceron](https://pawlabs.org/breeds/beauceron) | – | 2026-12-16 |
| 136 | [neapolitan-mastiff](https://pawlabs.org/breeds/neapolitan-mastiff) (AKC 119) | – | 2026-12-16 |
| 137 | [spinone-italiano](https://pawlabs.org/breeds/spinone-italiano) (AKC 113) | – | 2026-12-16 |
| 138 | [nederlandse-kooikerhondje](https://pawlabs.org/breeds/nederlandse-kooikerhondje) (AKC 158) | – | 2026-12-16 |
| 139 | [welsh-springer-spaniel](https://pawlabs.org/breeds/welsh-springer-spaniel) (AKC 141) | – | 2026-12-16 |
| 140 | [puli](https://pawlabs.org/breeds/puli) (AKC 177) | – | 2026-12-16 |
| 141 | [polish-lowland-sheepdog](https://pawlabs.org/breeds/polish-lowland-sheepdog) (AKC 192) | – | 2026-12-16 |
| 142 | [treeing-walker-coonhound](https://pawlabs.org/breeds/treeing-walker-coonhound) (AKC 143) | – | 2026-12-16 |
| 143 | [wirehaired-vizsla](https://pawlabs.org/breeds/wirehaired-vizsla) (AKC 130) | – | 2026-12-16 |
| 144 | [tibetan-mastiff](https://pawlabs.org/breeds/tibetan-mastiff) (AKC 142) | – | 2026-12-16 |
| 145 | [kuvasz](https://pawlabs.org/breeds/kuvasz) (AKC 179) | – | 2026-12-16 |
| 146 | [norwich-terrier](https://pawlabs.org/breeds/norwich-terrier) (AKC 109) | – | 2026-12-16 |
| 147 | [norfolk-terrier](https://pawlabs.org/breeds/norfolk-terrier) (AKC 126) | – | 2026-12-16 |
| 148 | [ibizan-hound](https://pawlabs.org/breeds/ibizan-hound) (AKC 174) | – | 2026-12-16 |
| 149 | [welsh-terrier](https://pawlabs.org/breeds/welsh-terrier) (AKC 114) | – | 2026-12-16 |
| 150 | [berger-picard](https://pawlabs.org/breeds/berger-picard) (AKC 166) | – | 2026-12-16 |
| 151 | [miniature-bull-terrier](https://pawlabs.org/breeds/miniature-bull-terrier) (AKC 105) | – | 2026-12-16 |
| 152 | [entlebucher-mountain-dog](https://pawlabs.org/breeds/entlebucher-mountain-dog) (AKC 178) | – | 2026-12-16 |
| 153 | [pharaoh-hound](https://pawlabs.org/breeds/pharaoh-hound) (AKC 180) | – | 2026-12-16 |
| 154 | [australian-terrier](https://pawlabs.org/breeds/australian-terrier) (AKC 150) | – | 2026-12-16 |
| 155 | [kerry-blue-terrier](https://pawlabs.org/breeds/kerry-blue-terrier) (AKC 155) | – | 2026-12-16 |
| 156 | [lakeland-terrier](https://pawlabs.org/breeds/lakeland-terrier) (AKC 157) | – | 2026-12-16 |
| 157 | [petit-basset-griffon-vendeen](https://pawlabs.org/breeds/petit-basset-griffon-vendeen) (AKC 161) | – | 2026-12-16 |
| 158 | [smooth-fox-terrier](https://pawlabs.org/breeds/smooth-fox-terrier) (AKC 144) | – | 2026-12-16 |
| 159 | [bluetick-coonhound](https://pawlabs.org/breeds/bluetick-coonhound) (AKC 132) | – | 2026-12-16 |
| 160 | [irish-water-spaniel](https://pawlabs.org/breeds/irish-water-spaniel) (AKC 169) | – | 2026-12-16 |
| 161 | [clumber-spaniel](https://pawlabs.org/breeds/clumber-spaniel) (AKC 133) | – | 2026-12-16 |
| 162 | [black-and-tan-coonhound](https://pawlabs.org/breeds/black-and-tan-coonhound) (AKC 137) | – | 2026-12-16 |
| 163 | [irish-red-and-white-setter](https://pawlabs.org/breeds/irish-red-and-white-setter) (AKC 162) | – | 2026-12-16 |
| 164 | [american-foxhound](https://pawlabs.org/breeds/american-foxhound) (AKC 188) | – | 2026-12-16 |
| 165 | [cesky-terrier](https://pawlabs.org/breeds/cesky-terrier) (AKC 197) | – | 2026-12-16 |
| 166 | [finnish-lapphund](https://pawlabs.org/breeds/finnish-lapphund) (AKC 127) | – | 2026-12-16 |
| 167 | [field-spaniel](https://pawlabs.org/breeds/field-spaniel) (AKC 148) | – | 2026-12-16 |
| 168 | [glen-of-imaal-terrier](https://pawlabs.org/breeds/glen-of-imaal-terrier) (AKC 165) | – | 2026-12-16 |
| 169 | [sussex-spaniel](https://pawlabs.org/breeds/sussex-spaniel) (AKC 175) | – | 2026-12-16 |
| 170 | [otterhound](https://pawlabs.org/breeds/otterhound) (AKC 189) | – | 2026-12-16 |
| 171 | [american-hairless-terrier](https://pawlabs.org/breeds/american-hairless-terrier) (AKC 108) | – | 2026-12-16 |
| 172 | [barbet](https://pawlabs.org/breeds/barbet) (AKC 129) | – | 2026-12-16 |
| 173 | [american-water-spaniel](https://pawlabs.org/breeds/american-water-spaniel) (AKC 176) | – | 2026-12-16 |
| 174 | [azawakh](https://pawlabs.org/breeds/azawakh) (AKC 195) | – | 2026-12-16 |
| 175 | [belgian-laekenois](https://pawlabs.org/breeds/belgian-laekenois) (AKC 196) | – | 2026-12-16 |
| 176 | [biewer-terrier](https://pawlabs.org/breeds/biewer-terrier) (AKC 74) | – | 2026-12-16 |
| 177 | [bergamasco-sheepdog](https://pawlabs.org/breeds/bergamasco-sheepdog) (AKC 183) | – | 2026-12-16 |
| 178 | [cirneco-dell-etna](https://pawlabs.org/breeds/cirneco-dell-etna) (AKC 184) | – | 2026-12-16 |
| 179 | [canaan-dog](https://pawlabs.org/breeds/canaan-dog) (AKC 193) | – | 2026-12-16 |
| 180 | [chinook](https://pawlabs.org/breeds/chinook) (AKC 198) | – | 2026-12-16 |
| 181 | [icelandic-sheepdog](https://pawlabs.org/breeds/icelandic-sheepdog) (AKC 138) | – | 2026-12-16 |
| 182 | [danish-swedish-farmdog](https://pawlabs.org/breeds/danish-swedish-farmdog) (AKC 170) | – | 2026-12-16 |
| 183 | [dandie-dinmont-terrier](https://pawlabs.org/breeds/dandie-dinmont-terrier) (AKC 186) | – | 2026-12-16 |
| 184 | [english-foxhound](https://pawlabs.org/breeds/english-foxhound) (AKC 187) | – | 2026-12-16 |
| 185 | [harrier](https://pawlabs.org/breeds/harrier) (AKC 199) | – | 2026-12-16 |
| 186 | [mudi](https://pawlabs.org/breeds/mudi) (AKC 125) | – | 2026-12-16 |
| 187 | [manchester-terrier](https://pawlabs.org/breeds/manchester-terrier) (AKC 131) | – | 2026-12-16 |
| 188 | [lowchen](https://pawlabs.org/breeds/lowchen) (AKC 159) | – | 2026-12-16 |
| 189 | [norwegian-buhund](https://pawlabs.org/breeds/norwegian-buhund) (AKC 173) | – | 2026-12-16 |
| 190 | [lancashire-heeler](https://pawlabs.org/breeds/lancashire-heeler) (AKC 190) | – | 2026-12-16 |
| 191 | [portuguese-podengo-pequeno](https://pawlabs.org/breeds/portuguese-podengo-pequeno) (AKC 164) | – | 2026-12-16 |
| 192 | [plott-hound](https://pawlabs.org/breeds/plott-hound) (AKC 171) | – | 2026-12-16 |
| 193 | [pyrenean-shepherd](https://pawlabs.org/breeds/pyrenean-shepherd) (AKC 191) | – | 2026-12-16 |
| 194 | [norwegian-lundehund](https://pawlabs.org/breeds/norwegian-lundehund) (AKC 202) | – | 2026-12-16 |
| 195 | [toy-fox-terrier](https://pawlabs.org/breeds/toy-fox-terrier) (AKC 106) | – | 2026-12-16 |
| 196 | [sealyham-terrier](https://pawlabs.org/breeds/sealyham-terrier) (AKC 163) | – | 2026-12-16 |
| 197 | [pumi](https://pawlabs.org/breeds/pumi) (AKC 169) | – | 2026-12-16 |
| 198 | [skye-terrier](https://pawlabs.org/breeds/skye-terrier) (AKC 181) | – | 2026-12-16 |
| 199 | [grand-basset-griffon-vendeen](https://pawlabs.org/breeds/grand-basset-griffon-vendeen) (AKC 200) | – | 2026-12-16 |
| 200 | [sloughi](https://pawlabs.org/breeds/sloughi) (AKC 201) | – | 2026-12-16 |
| 201 | [russian-toy](https://pawlabs.org/breeds/russian-toy) (AKC 145) | – | 2026-12-16 |
