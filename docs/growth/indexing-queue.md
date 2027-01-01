# Pages to ask Google to visit again

From Search Console's "Crawled - currently not indexed" report, read on
2026-12-23 (data to 2026-12-18): 122 of the 201 breed profiles are not indexed.
120 of them were last visited before the sourced rewrites of 2026-12-13 to
2026-12-17 went live, so Google is still judging the old text. Finnish Spitz and
Cesky Terrier were visited on or after 16 December and are left off.

Requests may help, but nobody has tested it here. Of the 16 profiles on the 2026-11-30 list that Google
visited again between 1 and 5 December, it indexed 12.
There was no comparison group, so some may have come back without being asked.

The first version of this list went by day: new and changed pages first, then the profiles,
highest search interest first (the relative scores in `data/search-demand.json`,
a seed estimate, not measured volume), then the rebuilt rankings. The list is a
snapshot and does not update itself.

## The test (do this first)

Does asking Google to come back make any difference? On 2026-12-24, 40 rare
breeds that Google had not visited since their rewrite were split at random.
Ask for the first 20, leave the other 20 alone, and compare them after 21 days.

Asking for one page more than once does not help, so ask once.

### Request, first day

**All ten requested on 2026-12-28.** Irish Red and White Setter and Irish Water
Spaniel were already indexed by then, so leave both out of the count.

https://pawlabs.org/breeds/canaan-dog
https://pawlabs.org/breeds/cirneco-dell-etna
https://pawlabs.org/breeds/clumber-spaniel
https://pawlabs.org/breeds/entlebucher-mountain-dog
https://pawlabs.org/breeds/irish-red-and-white-setter
https://pawlabs.org/breeds/irish-water-spaniel
https://pawlabs.org/breeds/kerry-blue-terrier
https://pawlabs.org/breeds/lakeland-terrier
https://pawlabs.org/breeds/lancashire-heeler
https://pawlabs.org/breeds/miniature-bull-terrier

### Request, second day

**All ten requested on 2026-12-29.** None was indexed beforehand. Google last
visited Schipperke on 7 December, Xoloitzcuintli on 4 November and the other
eight in October, all before the rewrites.

https://pawlabs.org/breeds/mudi
https://pawlabs.org/breeds/norwegian-buhund
https://pawlabs.org/breeds/portuguese-podengo-pequeno
https://pawlabs.org/breeds/schipperke
https://pawlabs.org/breeds/sealyham-terrier
https://pawlabs.org/breeds/silky-terrier
https://pawlabs.org/breeds/sussex-spaniel
https://pawlabs.org/breeds/toy-fox-terrier
https://pawlabs.org/breeds/welsh-springer-spaniel
https://pawlabs.org/breeds/xoloitzcuintli

### Do not request before the result is read

https://pawlabs.org/breeds/american-hairless-terrier
https://pawlabs.org/breeds/american-water-spaniel
https://pawlabs.org/breeds/belgian-laekenois
https://pawlabs.org/breeds/bergamasco-sheepdog
https://pawlabs.org/breeds/curly-coated-retriever
https://pawlabs.org/breeds/dandie-dinmont-terrier
https://pawlabs.org/breeds/grand-basset-griffon-vendeen
https://pawlabs.org/breeds/great-swiss-mountain-dog
https://pawlabs.org/breeds/ibizan-hound
https://pawlabs.org/breeds/manchester-terrier
https://pawlabs.org/breeds/miniature-american-shepherd
https://pawlabs.org/breeds/nederlandse-kooikerhondje
https://pawlabs.org/breeds/norwegian-lundehund
https://pawlabs.org/breeds/petit-basset-griffon-vendeen
https://pawlabs.org/breeds/plott-hound
https://pawlabs.org/breeds/polish-lowland-sheepdog
https://pawlabs.org/breeds/pyrenean-shepherd
https://pawlabs.org/breeds/tibetan-spaniel
https://pawlabs.org/breeds/treeing-walker-coonhound
https://pawlabs.org/breeds/wirehaired-vizsla

### Only check: Google came back to these by itself between 17 and 24 December

https://pawlabs.org/breeds/alaskan-malamute
https://pawlabs.org/breeds/american-english-coonhound
https://pawlabs.org/breeds/biewer-terrier
https://pawlabs.org/breeds/bluetick-coonhound
https://pawlabs.org/breeds/boykin-spaniel
https://pawlabs.org/breeds/chihuahua
https://pawlabs.org/breeds/english-foxhound
https://pawlabs.org/breeds/german-pinscher
https://pawlabs.org/breeds/italian-greyhound
https://pawlabs.org/breeds/otterhound
https://pawlabs.org/breeds/pointer
https://pawlabs.org/breeds/shih-tzu
https://pawlabs.org/breeds/smooth-fox-terrier
https://pawlabs.org/breeds/spanish-water-dog
https://pawlabs.org/breeds/swedish-vallhund

### Reading the result, 21 days after the second ten are requested

**First look, 1 January** (server logs, people arriving from Google since 28 December): 8 of the 20 requested
pages had visitors, 15 visits in all, 8 of them to the Xoloitzcuintli. Of the 20 left alone, one page had one. In the ten
days before, it was 4 pages and 2. Googlebot has been back to all 20 requested pages and 8 of the others. Promising, but small.

That is **2027-01-19**: they went in on 29 December. Some of the pages left alone may
also have been indexed before 28 December, so leave out any that Google last
crawled before that date and already had in its index.

Look up all 55 in Search Console and count how many of each group are indexed.

- The requested group is at least five ahead of the other: requests work, carry
  on with the batches below, then the 20 that were left alone.
- It is not: stop making requests. They are not what is holding the pages back.
- Fewer than 8 of the 15 are indexed: Google has read the new text and still
  says no, so the doubt is more likely about the whole site than about any page.

The fireworks and thunder guides came off this list because Google read both
again on 2026-12-24.

## Early look, 31 December 2026

Two to three days after the requests, not the planned 21. Search Console, last 24 hours:

| | Requested, leaving out the two already in | Left alone |
|---|---|---|
| Shown in Google searches | 18 of 18 | 0 of 20 |
| Read again by Google (server log) | 18 of 18, the same evening | 7 of 20, all on 30 and 31 December |

The Xoloitzcuintli page went from no views to 110 views and 5 clicks in a day, at an average position of 10. Part of that is
word-game searches such as "animal with x", so do not expect it from every breed.

What this does not show yet: whether the pages left alone catch up by themselves. That is what 19 January is for, so those
20 stay untouched until then. If they do catch up, requests still save the weeks of waiting.

## Next pages to request

Made on 31 December from the old day lists: only pages Google has not read since the rewrites went live on 17 December, each
listed once. The pages it reread by itself are gone. Rare breeds and lesser-known pairs come first, because those are the
ones that rank; the most popular breeds come last. Ten a day at most, each page once.

### Batch 1

**All ten requested on 2026-12-31.** None was on Google before. The three comparisons were last read in October and
November, while they were still redirects.

https://pawlabs.org/compare/neapolitan-mastiff-vs-tibetan-mastiff-comparison
https://pawlabs.org/compare/cavalier-king-charles-spaniel-vs-tibetan-spaniel-comparison
https://pawlabs.org/compare/gordon-setter-vs-irish-red-and-white-setter-comparison
https://pawlabs.org/breeds/affenpinscher
https://pawlabs.org/breeds/boerboel
https://pawlabs.org/breeds/borzoi
https://pawlabs.org/breeds/brussels-griffon
https://pawlabs.org/breeds/chinese-crested
https://pawlabs.org/breeds/dogo-argentino
https://pawlabs.org/breeds/dogue-de-bordeaux

### Batch 2

**Not finished.** Only the Icelandic Sheepdog was requested, on 2027-01-01 at 18:54; then Google's daily limit
stopped the rest. Batch 1 was sent the evening before, about 21 hours earlier, so the limit probably counts the last
24 hours. The other nine are still to be requested.

https://pawlabs.org/breeds/icelandic-sheepdog
https://pawlabs.org/breeds/neapolitan-mastiff
https://pawlabs.org/breeds/norfolk-terrier
https://pawlabs.org/breeds/tibetan-terrier
https://pawlabs.org/breeds/finnish-lapphund
https://pawlabs.org/compare/best-dogs-for-older-owners-low-energy
https://pawlabs.org/compare/best-dogs-for-people-who-travel
https://pawlabs.org/compare/best-dogs-for-hot-climates
https://pawlabs.org/compare/best-dogs-for-therapy-assistance-work
https://pawlabs.org/compare/best-dogs-small-houses-terraces

### Batch 3

https://pawlabs.org/compare/best-dog-breeds-for-homes-with-other-pets
https://pawlabs.org/compare/best-dogs-active-families-older-kids
https://pawlabs.org/compare/best-low-energy-dogs-sofa-companions
https://pawlabs.org/compare/herding-breeds-ranked-for-family-life
https://pawlabs.org/compare/terrier-breeds-ranked-for-family-life
https://pawlabs.org/compare/working-group-breeds-family-life-ranking
https://pawlabs.org/compare/dogs-lowest-chronic-health-risks
https://pawlabs.org/compare/best-dogs-for-nervous-anxious-owners
https://pawlabs.org/compare/best-dogs-apartment-living-no-yard
https://pawlabs.org/compare/best-dogs-for-home-security

### Batch 4

https://pawlabs.org/compare/best-dogs-for-rural-properties
https://pawlabs.org/compare/best-dogs-for-agility-obedience-scent-work
https://pawlabs.org/breeds/basenji
https://pawlabs.org/breeds/basset-hound
https://pawlabs.org/breeds/bichon-frise
https://pawlabs.org/breeds/bloodhound
https://pawlabs.org/breeds/border-terrier
https://pawlabs.org/breeds/bull-terrier
https://pawlabs.org/breeds/bullmastiff
https://pawlabs.org/breeds/chinese-shar-pei

### Batch 5

https://pawlabs.org/breeds/chow-chow
https://pawlabs.org/breeds/cocker-spaniel
https://pawlabs.org/breeds/english-setter
https://pawlabs.org/breeds/english-springer-spaniel
https://pawlabs.org/breeds/gordon-setter
https://pawlabs.org/breeds/japanese-chin
https://pawlabs.org/breeds/keeshond
https://pawlabs.org/breeds/maltese
https://pawlabs.org/breeds/miniature-pinscher
https://pawlabs.org/breeds/newfoundland

### Batch 6

https://pawlabs.org/breeds/pekingese
https://pawlabs.org/breeds/samoyed
https://pawlabs.org/breeds/scottish-terrier
https://pawlabs.org/breeds/soft-coated-wheaten-terrier
https://pawlabs.org/breeds/staffordshire-bull-terrier
https://pawlabs.org/breeds/west-highland-white-terrier
https://pawlabs.org/breeds/shetland-sheepdog
https://pawlabs.org/breeds/american-staffordshire-terrier
https://pawlabs.org/breeds/belgian-sheepdog
https://pawlabs.org/breeds/giant-schnauzer

### Batch 7

https://pawlabs.org/breeds/brittany-spaniel
https://pawlabs.org/it/razze-di-cani-per-climi-caldi
https://pawlabs.org/it/razze-di-cani-senza-toelettatura
https://pawlabs.org/breeds/chesapeake-bay-retriever
https://pawlabs.org/breeds/akita
https://pawlabs.org/breeds/beagle
https://pawlabs.org/breeds/bernese-mountain-dog
https://pawlabs.org/breeds/boxer
https://pawlabs.org/breeds/bulldog
https://pawlabs.org/breeds/doberman-pinscher

### Batch 8

https://pawlabs.org/breeds/french-bulldog
https://pawlabs.org/breeds/german-shepherd-dog
https://pawlabs.org/breeds/golden-retriever
https://pawlabs.org/breeds/great-dane
https://pawlabs.org/breeds/havanese
https://pawlabs.org/breeds/mastiff
https://pawlabs.org/breeds/pembroke-welsh-corgi
https://pawlabs.org/breeds/shiba-inu
https://pawlabs.org/breeds/siberian-husky
https://pawlabs.org/breeds/yorkshire-terrier

### Batch 9

https://pawlabs.org/breeds/cairn-terrier
https://pawlabs.org/breeds/australian-shepherd
https://pawlabs.org/breeds/boston-terrier
