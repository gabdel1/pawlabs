# Changelog

## 2026-12-27 — Child-friendly scores leave the free download

- `/data/breed-trait-scores.csv` no longer has the `child_friendly` column. It is the American Kennel Club's rating converted, so it is not ours to license. The scores still show on the site. `scripts/check-trait-csv.ts` fails if the column comes back.
- The About page, the Affiliate Disclosure, `llms.txt` and the note under comparisons now say which scores use the AKC's ratings. The About page used to say all 14 were checked against them.

## 2026-12-27 — The rankings page says where the scores come from

- `/data/breed-trait-rankings` now names the American Kennel Club as the source of the child-friendly score, which is a direct conversion of its rating (1 → 2, 3 → 6, 4 → 7, 5 → 8). Checked for all 200 breeds the AKC rates; the Jack Russell Terrier is the exception.
- Energy, shedding and barking use the AKC's ratings as a guide. The other ten traits have not changed since 30 November and are PawLabs' own.
- The copies on GitHub and Kaggle date from 30 November, before the AKC-based changes. The page says so.

## 2026-12-24 — Which dogs live in Zurich and New York

- New guide, `/guides/zurich-and-new-york-dogs`: 24 breeds and poodle crosses in Zurich's register from 2014 to 2025, beside New York's 2026 licence records. The counts are downloadable (`/data/city-dogs.csv`), and so is the script that makes them (`public/data/count-city-dogs.py`).
- Zurich renamed breeds in 2025, so old and new names are added together. Its 87 small "Pudelpointers" of 2014 are counted as poodles.

## 2026-12-24 — Honest accuracy and bar scales, and head-to-heads linked higher up

- The identifier's answer on accuracy quoted "about three times in four". That came from the site's own profile pictures, some of them generated, so it said nothing about visitors' photos. The figure is gone until there is a test on real, labelled photos.
- Breed pages with a head-to-head link to it in one line under the header (the two newest).
- Bars for fear of fireworks and thunder now run from 0 to 100%, on the guides, the breed pages and the pictures. They stopped at 60% or 45%, which made half the dogs look like nearly all of them.
- Links copied or shared from the site carry `?from=share-<network>`, so the server log shows which shares bring visits. Canonical addresses are unchanged.
- The outreach drafts no longer suggest the photo tool for rescue listings.
- Six ready posts for breed groups on Facebook, with plain charts and a link tag each (`docs/growth/facebook-posts.md`, `scripts/generate-post-charts.ts`).

## 2026-12-24 — Comparison articles get their own picture

- Microsoft's news feed (MSN and the Edge new tab page) loaded the site's logo for about 132,000 different addresses between 10 and 24 December, soon after its robot read two comparison articles. All but two articles offered it only the generic site picture. Each now has one showing its first two breeds, in link previews and structured data (`scripts/generate-compare-cards.ts`, run in prebuild).
- `favicon.ico` went from 82 KB to 8 KB. The feed's requests for it came to about 17 GB in two weeks.

## 2026-12-24 — Weight and life span join the biggest differences

- Side-by-side comparisons now say when one breed is clearly heavier or usually lives longer, ahead of the scores. The two ranges must barely overlap, so a breed with several sizes, such as the Poodle, is not called heavier than a Beagle.
- "Usually lives longer" also has to agree with the medians in the 2024 UK study (`src/data/uk-lifespans.json`). Without that check, about one claim in ten contradicted it.

## 2026-12-24 — Apartment score takes size and energy into account

- The "Apartment Friendly" score on `/compare` and in comparison articles used only adaptability and barking, so quiet big dogs scored high: 8 for the Scottish Deerhound, whose profile calls it a poor apartment dog. It now also counts energy and size, and tops out at 5 for large breeds and 4 for giant ones.
- Seven breeds labelled Large were called "giant" in their profile questions. They now say "very large".

## 2026-12-24 — Comparison results redesigned

- `/compare` shows the chosen breeds as photo cards, then the biggest differences in words, then a named bar per breed for eight scores. The old table's styles never reached it, so it showed as bare text and ran off the side on phones.
- Up to four breeds at a time, with starter pairs, a copy-link button and a link to the full article when there is one.
- Articles comparing two to four breeds use the same panel. Rankings keep a sortable table, now with photos and bars, which becomes one card per breed on phones.
- The scores are worked out in one place, `src/lib/breed-criteria.ts`; the panel is `src/lib/faceoff.ts`.

## 2026-12-24 — Photo identifier results are easier to share

- The result shows the picture people will share, with buttons to share, copy or save it and links for Facebook, WhatsApp and X. On a computer, sharing used to copy only a line of text.
- Shared links go to `/what-breed-is-my-dog/<breed>`, which previews as that breed and offers a photo check. The pages are noindex and stay out of the sitemap. They hold the breed only, never the visitor's photo.
- Tall phone photos are no longer cropped hard in the picture, so heads and feet stay in.
- `scripts/generate-identify-cards.ts` draws the previews in prebuild. It shares `scripts/lib/card.ts` with the noise cards.

## 2026-12-24 — Breed profiles show firework and thunder fear

- 64 breed profiles have a box with the share of dogs often afraid of fireworks and thunder against the average for all dogs, and a button to the breed's shareable picture. Poodle, Dachshund and Collie list each variety surveyed. The Akita has figures but no picture.
- Labrador, Lagotto, Staffordshire Bull Terrier and Spanish Water Dog profiles and the nervous-owners ranking now say "of the 14 breeds" where they said "of any breed". The published study compared 14; the open data covers more, and some of those score higher or lower.

## 2026-12-24 — Thunder guide and shareable breed cards

- `/guides/dogs-scared-of-thunder-by-breed` ranks the same 75 breeds and varieties by fear of thunder, compares it with fireworks, and sums up what storm phobia studies found about medicines, recordings and pressure wraps. CSV at `/data/thunder-fear-by-breed.csv`.
- `/noise-fear/<breed>` gives 65 breeds a picture of their fireworks and thunder figures, with share buttons and a link preview of its own. Both noise guides have a breed picker for it. The pages are noindex and stay out of the sitemap, like quiz results.
- `scripts/generate-noise-cards.ts` draws the pictures in prebuild (wide for link previews, tall for Pinterest). `docs/growth/pinterest/noise-pins.csv` is the bulk upload file.

## 2026-12-24 — New guide: firework fear by breed

- `/guides/dogs-scared-of-fireworks-by-breed` ranks 75 breeds and varieties by how many dogs were often afraid of fireworks, counted from the Finnish survey's open data (at least 50 dogs each), with sample sizes, 95% ranges and figures by age.
- The table is free to reuse as a CSV at `/data/firework-fear-by-breed.csv`. Linked from the fireworks and anxious breeds guides, the homepage, the footer and llms.txt.
- Outreach drafts for it are in `docs/growth/outreach.md`.

## 2026-12-24 — Behaviour research added to another 24 breed profiles

- 24 more profiles say what owner surveys, behaviour tests and vet records found about the breed: Akita, Australian Terrier, Beagle, Bearded Collie, Belgian Malinois, Belgian Sheepdog, Belgian Tervuren, Brittany, Bullmastiff, Dachshund, English Springer, Flat-Coated Retriever, German Wirehaired Pointer, Giant Schnauzer, Golden Retriever, Irish Wolfhound, Keeshond, Kooikerhondje, Leonberger, Newfoundland, Portuguese Water Dog, Schipperke, Tibetan Terrier and Welsh Springer. That makes 67 profiles.
- Listed strengths and weaknesses changed where the research did not support them. The Dachshund is no longer "fearless", and "prone to separation anxiety" is gone from the Keeshond and Brittany.
- Stricter test: many owners' answers on gunshots and being left alone could not be graded, so a breed is called high or low only if the difference also holds without those dogs. Two published lines failed it and were corrected: gunshot fear in the Australian Shepherd, and trouble when left alone in the Lagotto Romagnolo.

## 2026-12-24 — Behaviour research added to 24 more breed profiles

- 24 profiles now say what owner surveys and vet records found about fear, noise, aggression, tail chasing and being left alone in that breed: American Staffordshire, Australian Shepherd, Border Terrier, Boston, Boxer, Cardigan Corgi, Cavalier, Dalmatian, Doberman, French Bulldog, Great Dane, Havanese, Miniature Pinscher, Papillon, Parson Russell, Rottweiler, Samoyed, Siberian Husky, Standard Schnauzer, Swedish Vallhund, Tibetan Spaniel, Toller, Westie and Whippet.
- Answers and listed weaknesses changed where the research disagreed with them. The Toller's "prone to separation anxiety" is gone (3 of 149), and the Havanese is no longer "friendly with everyone" (40 of 87 often afraid of unfamiliar dogs).
- Correction: five pages gave the survey's overall aggression measure as if it meant aggression toward family or strangers. That measure also counts dogs that are high on neither. Recounted as described, the average for all dogs is 11%, not 14%. Fixed on the home security, easy-to-train small dogs and nervous owners rankings and the Poodle and Chihuahua profiles. No ranking order changes.

## 2026-12-24 — Family rankings use the Finnish survey's open data

- Nine rankings said no survey figures existed for breeds that the open data does cover. They now give the counts, the sample sizes and the average for all dogs: hounds, toy, sporting, working, non-sporting, terrier, herding, first-time owners and teenagers.
- The Papillon drops to last of the toy breeds and to seventh for first-time owners (10 of 57 aggressive toward family; a small sample). The Tibetan Spaniel drops to last of the non-sporting breeds (11 of 75).

## 2026-12-24 — Twelve ranking pages rebuilt on better sources

- Rebuilt with kennel club lists, studies and UK charity advice: cold climates, easy-to-train small dogs, low grooming, low shedding, health, nervous owners, small houses, flats, quiet breeds, home security, rural homes and dog sports. Every page now says where no study covers a breed.
- New leaders: Siberian Husky (cold), Cavalier (easy-to-train small dogs), Lancashire Heeler (health), Golden Retriever (nervous owners). Dog sports are now ranked on 2025 AKC title counts.
- Counts from the Finnish survey's open data changed three orders: the Papillon drops to fourth for beginners, the Rottweiler to fifth for home security, and the Tibetan Spaniel leaves the nervous owners page.
- Breed profiles: the two links above the FAQs no longer run together.

## 2026-12-24 — Behaviour research added to 20 breed profiles

- 20 profiles now say what large owner surveys found about fear, noise, aggression, restlessness and being left alone in that breed: Bernese, Border Collie, Cairn, Chihuahua, Chinese Crested, Collie, Coton, Finnish Lapphund, German Shepherd, Golden, Jack Russell, Labrador, Lagotto, Miniature Schnauzer, Pembroke Corgi, Poodle, Shetland Sheepdog, Spanish Water Dog, Staffordshire and Wheaten.
- Answers on children, first-time owners, other pets and training were corrected where the research made them too rosy or too harsh. Scores, sizes and lifespans are unchanged.
- Counts for breeds the main paper does not report separately were tallied from its open dataset, and checked by three separate counts.
- Working dogs ranking: corrected the line saying the survey had no figure for the Standard Schnauzer; the open data has 72.

## 2026-12-23 — Five more breed group rankings checked against AKC lists and research

- Working, Non-Sporting, Sporting, Toy and Hound rankings now say which breeds are on the AKC's family and kids lists, and what the two Finnish behaviour studies found. Each page says plainly which ranked breeds the studies did not cover.
- Working: Chinook rises to third. Non-Sporting: American Eskimo Dog rises above the Poodle, and the page now recommends a Standard. Sporting: Irish Setter joins at third, and UK vet data on aggression in English Cocker Spaniels is added. Toy: Biewer Terrier rises to third, with a new section on small dogs and aggression. Hound: order unchanged; the page now says there is no good breed research on hounds.
- Fixed a dead link to the American Cavalier King Charles Spaniel Club on the Cavalier profile and two comparison pages.

## 2026-12-23 — Behaviour research added to family rankings; Collie moved down

- New evidence: two University of Helsinki studies (13,715 and 9,270 dogs) that compare breeds on aggression and fear. In both, the Rough Collie is among the highest for aggression (about 10% toward its own family) and the Smooth Collie among the lowest. The second paper's Supplementary Table S1 appears to have the two collie rows swapped: its counts do not fit its own odds ratios, chart or text, nor the first paper. The pages follow the text and charts.
- Herding ranking: Icelandic Sheepdog is now first; the Collie drops from first to seventh.
- Terrier ranking: Staffordshire Bull Terrier rises to third, Cesky Terrier joins, and the Miniature Schnauzer (highest rate of aggression) moves to a mention.
- Teenagers ranking: rebuilt with two studies of teenagers and dogs. The Boxer moves above the Wirehaired Pointing Griffon.
- Corrections to two pages published earlier the same day: the Collie leaves the toddlers ranking (it was second), and the Golden Retriever replaces the Poodle at the top for first-time owners, because the smaller Poodles also had high odds of aggression.

## 2026-12-23 — Ranking tables open in ranking order

- The comparison table on ranking pages opened sorted by its first trait, so it showed a different order from the page. It now opens in ranking order, with a Ranking button to go back to it. Pages whose numbered headings do not match the table's breeds keep the old behaviour.
- 22 ranking tables now include the score the page is about: child friendliness for toddlers and family rankings, pet friendliness for homes with other pets, shedding for allergies, watchdog ability for home security. The full list is in data/rewrites/comparison-criteria-2026-12-23.json.

## 2026-12-23 — Active families and low-energy rankings rebuilt on evidence

- Active families with older kids: now checked against five AKC lists (family, kids, active owners, hiking, running) and two studies of teenagers and dogs. The Vizsla moves to first, because its club prefers homes with no children under 12. Portuguese Water Dog and Brittany join; the Chinook and Entlebucher move to a mention.
- Low-energy dogs: the page did not use the AKC's calm breeds guide and ranked the Basset Hound last, though it has the joint lowest AKC energy score. Basset is now second; Tibetan Spaniel, Whippet, Saint Bernard and Clumber Spaniel join; Skye drops to seventh; Biewer, Chow Chow and Neapolitan Mastiff move to a mention. Adds a UK survey of how much 12,314 dogs are walked and a study of overweight dogs. Fixes a sentence that ended midway.

## 2026-12-23 — First-time owners and toddlers rankings rebuilt on evidence

- First-time owners: the page said only two ranked breeds had a source recommending them for beginners, but the AKC lists nine breeds for first-time owners. Now ranked from that list plus the Golden Retriever. Papillon, Shih Tzu, Whippet and English Springer Spaniel join; Biewer, Havanese and Bichon move to a mention, and the page explains why the Boxer and Wheaten Terrier are not ranked.
- Toddlers: opens with safety, and now checks each breed against the AKC's list of 25 breeds for kids. Chinook joins at third. Adds listed breeds whose clubs warn about toddlers, RSPCA safety rules and three studies of children and dogs.

## 2026-12-23 — Full-time workers and homes with other pets rebuilt on evidence

- Full-time workers: the page now opens with how long a dog can be left (RSPCA four hours, AKC article four to six) and no longer says that no source covers Greyhounds alone. The Staffordshire Bull Terrier (lowest rate of separation-related behaviour in a survey of 13,715 dogs) and Gordon Setter join; the Shar-Pei and French Bulldog move to a mention.
- Homes with other pets: the page said no source covers Labradors and cats, but the AKC lists nine breeds that are good with cats, Labrador included. Now ranked on that list, AKC scores with other dogs and breed club statements. Labrador, Basset, Beagle and Papillon join; Havanese, Keeshond, Toller and Bernese move to a mention. Adds two studies of dogs that fight at home and steps for introducing a cat.

## 2026-12-23 — Table figures checked against the breed profiles

- Compared the height, weight and life span fields of all 201 breeds with their profiles and the AKC breed pages. Corrected 35 figures on 32 breeds that no source in the profile supported, such as the German Shepherd's life span (9–13 → 12–14 years) and the Tibetan Mastiff's height (24–30 → 24–29 inches). The list, with the source of each, is in `data/rewrites/breed-figures-2026-12-23.json`.
- Where a standard sets only a limit or gives one figure, pages now say so ("up to 7 lb", "99 lb and up", "16 years") instead of inventing the other end. Applies to tables, profiles, puppy weight charts, share cards and pins.
- The comparison table says where its sizes and life spans come from.
- Redrew the breed share cards: 80 of 201 still showed figures from before the profile upgrades. Pins now redraw themselves when a breed is edited.

## 2026-12-23 — Therapy work and small houses rebuilt on evidence

- Therapy and service work: the page left out the Golden Retriever and Poodle because their profiles did not mention the work. Three studies and two AKC lists do. The ranking now starts from those, says which job each breed suits, and explains the legal difference between service and therapy dogs. Golden Retriever, Poodle, German Shepherd Dog, Collie and Greyhound join; Pointer, Keeshond, Wheaten, Sheltie and Chinook move to a mention.
- Small houses: chosen from the Kennel Club's home, garden and exercise listings for 181 breeds, with extra weight on barking. The Whippet and Dandie Dinmont join; the Barbet, listed for the country, leaves.

## 2026-12-23 — Travel ranking: Coton corrected; older owners banner removed

- The travel page said no source mentions the Coton and travel. The AKC says Cotons adapt well to travel; the entry now says so and links to it.
- The older owners page no longer shows its old banner, which pictured breeds the page does not recommend. The image stays in the media library.

## 2026-12-23 — Toy dogs in winter and older owners rebuilt on evidence

- Older owners: the page said no source speaks to older owners, but the AKC publishes a list of 12 breeds for them. The ranking now starts from that list and adds US and Irish research on falls. The Pomeranian replaces the Maltese; the Coton moves to first.
- Toy dogs in winter: every toy breed's AKC page and source pages were searched for statements on cold. The Coton de Tulear and Bichon Frise replace the Biewer Terrier and Affenpinscher. Adds when it is too cold and the signs to watch for.

## 2026-12-23 — Italian low-grooming page retranslated

- The page was still the old text, with owner reports and breeds the sourced English page no longer ranks. It is now a translation of the current English page.

## 2026-12-23 — Rankings: an unsupported claim removed, real snippets, visible update dates

- 29 rankings opened by saying no kennel club ranks breeds for that purpose. The AKC does publish lists for apartments, guard dogs, families and hiking, so those four pages now link to its list, and the claim is gone from the rest.
- 31 rankings have a hand-written meta description in place of a generated line about traits. The hot climates and travel pages also have shorter search titles.
- The date at the top of a comparison is now the last revision, matching the byline at the foot.

## 2026-12-23 — Hot climates and travel rankings rebuilt on evidence

- Hot climates: the page said no kennel club ranks breeds for heat, but the AKC lists 12. The ranking now starts from that list and checks it against the 2020 UK study of heat-related illness in 905,543 dogs. Greyhound and Great Dane are left out because of that study. New: nine higher-risk breeds with their odds, what triggers heat illness, and how to cool a dog.
- Travel: the Cavalier is out (3.45 times a Labrador's odds of heat illness, heart disease) and the Papillon is in. New: cabin carrier rules, car sickness research, flying, and US, UK and EU border rules, checked on 23 December 2026.
- The Italian hot-climates page was still the old unsourced text and ranked the Bergamasco. It is now a translation of the new English page.

## 2026-12-23 — Feeding charts by weight, in seven languages

- The dog food calculator pages now carry a feeding chart by body weight, computed at build time by the calculator's own code. Search Console shows people searching "by weight" in Hebrew and English.
- The Hebrew page's title uses the everyday word for food, which is the one people search.
- The daily comparison writer may no longer write about "the profile" outside the Sources section; the two published pages that did were corrected.

## 2026-12-23 — Three retired pairs restored, one new pair, queue reordered

- Neapolitan vs Tibetan Mastiff, Cavalier vs Tibetan Spaniel and Gordon vs Irish Red and White Setter are back as sourced pages; each had earned a click at position 6-11 before it was redirected to a group ranking.
- New: Airedale vs Irish Terrier, which Search Console shows people searching for.
- The daily queue now starts with less common pairs. Those reach positions 6-10; pairs like Golden vs Labrador sit at 35-50.

## 2026-12-23 — Fireworks guide, a guides hub, and links to every guide

- /guides/dogs-and-fireworks: what helped, from Riemer's survey of 1,225 owners, with the New Year's Eve drug trial, the video study of fear signs, and practical steps from the PDSA, Dogs Trust and the AKC.
- /guides was a 404 and the Christmas guide had one inbound link. src/lib/guides.ts now lists the guides and feeds the new hub, the footer, the homepage and llms.txt.
- Share images for the hub and the guides that had none.

## 2026-12-21 — Daily comparisons written from sourced profiles

- The daily comparison job (Mon/Wed/Fri) now writes from the two breeds' sourced profiles and FAQ answers only, and checks each draft before saving: every number must appear in the profiles, links must be breed pages or the profiles' sources, a Sources section is required, no scores or first-person claims. One retry, then nothing is saved and the failure is emailed.
- Roundup styles are no longer generated. The timer is back on after being paused on 2026-12-16 and 2026-12-21.

## 2026-12-21 — New guide: which dog breeds are most anxious

- /guides/anxious-dog-breeds, written from the University of Helsinki survey of 13,715 dogs (Salonen et al. 2020, Scientific Reports, with Supplementary Tables S1 and S7) and its follow-up on non-social fear (Hakanen et al. 2020). It covers how common each anxiety trait is, which of the 14 studied breeds and mixed breeds stood out, age and sex, environment, and the study's limits.
- The 12 studied breeds that have profiles link to it from their FAQ section.

## 2026-12-21 — Portuguese vs Spanish Water Dog rewritten; daily comparison job paused

- The Portuguese Water Dog vs Spanish Water Dog page, published by the daily job on 18 December in the old template, is rewritten from the two breeds' sourced profiles, with AKC ratings out of 5 and a sources list.
- The daily comparison timer is paused again so it publishes no more template pages.

## 2026-12-18 — Sources on the calculators

- The five calculators (dog age, chocolate toxicity, food, pregnancy, puppy weight) now end with a Sources list: the Merck Veterinary Manual, AKC, PetMD, Montoya et al. 2023, AAHA 2021, Cornell, and the WALTHAM charts with Salt et al. 2017. The puppy weight calculator previously cited only the paper inline.
- Removed the pregnancy red flag "puppy visible in the birth canal but not delivered within 10 minutes" in all seven languages. Neither Merck nor Cornell gives that limit; the 30-minute strong-contractions warning covers the case.

## 2026-12-18 — Sources on the two guides

- Christmas foods for dogs: every hazard now traces to the Merck Veterinary Manual, the FDA, the ASPCA, Pet Poison Helpline or the AKC, listed at the end of the page. Grapes and raisins now give Merck's rough risk threshold and the tartaric acid finding instead of "no known safe amount"; the unsupported "antifreeze tastes sweet" became the lethal dose; macadamia, holly, vegetable and rich-meal lines trimmed to what the sources say.
- Hypoallergenic dogs: rewritten around the 2012 Utrecht study (Vredegoor et al.), which found more Can f 1 on the coats of "hypoallergenic" breeds and no difference in home air. The coat-containment explanation is gone. Socialisation now follows the AVSAB statement, and the leanness point cites the Purina Labrador study instead of calling it "the single most effective intervention".

## 2026-12-17 — Last 16 template comparisons rewritten from sources

- The 16 comparison pages still on the old template are rewritten from the two breeds' sourced profiles: Aussie vs Miniature American Shepherd, Belgian Malinois vs German Shepherd, Bloodhound vs Redbone Coonhound, Chihuahua vs Papillon, Doberman vs Rottweiler, English vs Welsh Springer Spaniel, English Toy Spaniel vs Japanese Chin, Flat-Coated vs Golden Retriever, Golden Retriever vs Toller, Greyhound vs Scottish Deerhound, Komondor vs Newfoundland, Komondor vs Rottweiler, Miniature vs Standard Schnauzer, Pekingese vs Shih Tzu, Redbone Coonhound vs Rhodesian Ridgeback, Silky Terrier vs Yorkshire Terrier. Every indexable comparison and ranking is now sourced.
- AKC ratings are given out of 5; no 1–10 scores are compared. Each page ends with a sources list.
- Miniature Schnauzer profile: the triglyceride study (63 of 192 dogs) is dated 2007, matching the paper it cites (Xenoulis et al., PubMed 18196730), not 2008.

## 2026-12-17 — About page describes the sourced method

- The About page's "How we research a breed" section now describes how profiles are actually built since the December rewrite: kennel club pages and AKC ratings, breed clubs, published health studies, a sources list on every profile, both figures shown where sources disagree, and trait scores checked against the AKC's ratings.
- The "actively cleaning up first-person profiles" paragraph is updated: that work is finished.
- The German Shorthaired Pointer's search description now attributes the two-hours-a-day figure to the Kennel Club instead of stating it flat.

## 2026-12-16 — Search titles and descriptions for seven searched comparisons

- Search Console showed people searching for these pairs and seeing PawLabs around positions 5–12, but rarely clicking: English Toy Spaniel vs Cavalier (about 170 impressions, 0 clicks), Boykin vs American Water Spaniel, German Shorthaired vs Wirehaired Pointer, Beagle vs Dachshund, Cairn vs Yorkie, Golden vs Labrador and Kerry Blue vs Airedale. Their generic search descriptions ("Side-by-side trait scores, with the verdict") are replaced with hand-written ones that state the page's own answer; the English Toy Spaniel one leads with its British name, King Charles Spaniel, which is what many searchers type.

## 2026-12-16 — German, French and Italian calculators expanded

- All five German, French and Italian calculators now carry their English page's full explanation, FAQ and sources, translated, on the same basis as the Hebrew, Portuguese and Spanish pages: metric units, the English tables as lists, no facts beyond the English pages and no hotline numbers. Every translated calculator page now matches its English version in depth.

## 2026-12-16 — Hebrew, Portuguese and Spanish calculators expanded

- The remaining three Hebrew calculators (puppy weight, food, chocolate) and all five Portuguese and Spanish calculators now carry their English page's full explanation and FAQ, translated: 13 pages, each going from roughly 200–550 words to 800–1,200. Imperial figures are converted to metric; the English tables (food multipliers, body condition, puppy milestones, chocolate strength and dose bands) appear as lists. No facts beyond the English pages, and no phone numbers: the translations send readers to their vet or nearest veterinary emergency service, as before.

## 2026-12-16 — Hebrew age and pregnancy calculators expanded

- The two Hebrew calculators that earn the most Google clicks now carry the full explanation from their English versions, translated: why the seven-year rule is wrong and what changes at each life stage; why mating dates mislead, the three stages of labour and preparing for whelping. Each gets the English page's full FAQ and a sources line. No facts beyond the English pages.
- Translated calculator pages can now carry optional sections and sources (`sections`, `sources` in src/i18n/tools); pages without them are unchanged.

## 2026-12-16 — New sourced comparison: Kerry Blue Terrier vs Airedale Terrier

- **New page:** a two-breed comparison built only from the sourced Kerry Blue and Airedale profiles: size, coat, children, other dogs, exercise, training, grooming and allergies, barking, health and lifespan, with a sources list.
- **Why:** Search Console showed "kerry blue terrier vs airedale" getting impressions at about position 10 while landing on a retired three-way page. That old AmStaff/Kerry Blue/Airedale address now redirects (301) here instead of to the terrier ranking, and the pair is added to the look-alike list so the demand filter does not hide it.

## 2026-12-16 — Translated calculators back in search

- The 30 translated calculator pages (German, Spanish, French, Hebrew, Italian and Portuguese) are indexable again, back in the sitemap and listed as translations on the English calculators. Search Console showed the Hebrew dog age and pregnancy calculators earning 19 of the site's 147 Google clicks in the last 28 days, so hiding them cost real visitors. The 14 trait-ranking sub-pages stay out of search.

## 2026-12-16 — Last six breed rankings rebuilt from sources

- **Rebuilt:** terrier, toy, sporting and working group rankings for family life, quietest breeds, and lowest-shedding breeds for allergy sufferers. With this set, all 32 published ranking pages now rest only on the sourced breed profiles rather than PawLabs' own scores.
- **New picks:** terriers, Border Terrier, Rat Terrier, Welsh Terrier, American Hairless Terrier, Soft Coated Wheaten, Staffordshire Bull Terrier, Miniature Schnauzer, Wire Fox Terrier; toys, Cavalier, Havanese, Yorkshire Terrier, Biewer Terrier, Papillon, Maltese, Russian Toy; sporting, Golden Retriever, Labrador, Cocker Spaniel, Welsh Springer, Boykin Spaniel, Toller, Flat-Coated Retriever; working, Standard Schnauzer, Newfoundland, Danish-Swedish Farmdog, Chinook, Boxer, Bernese, Portuguese Water Dog, Saint Bernard; quietest, Whippet, Glen of Imaal, Coton de Tulear, Chow Chow, Sloughi, Basenji, Scottish Deerhound; lowest shedding, Xolo, American Hairless Terrier, Poodle, Bichon Frise, Maltese, Soft Coated Wheaten, Kerry Blue, Lagotto.
- The allergy page quotes the AKC that no dog is 100% hypoallergenic and advises time with a breed before committing. The terrier page, which the retired AmStaff/Kerry Blue/Airedale comparison redirects to, now covers those three breeds' cautions. The near-duplicate "Quiet Dog Breeds for Thin Walls, Newborns or Night Shifts" page, still ranked on PawLabs scores, is retired and now redirects (301) to the rebuilt quietest-breeds ranking.

## 2026-12-16 — Seven more breed rankings rebuilt from sources (third set)

- **Rebuilt:** small houses with terraces, low-energy sofa companions, non-sporting breeds for families, toy dogs for cold winters, healthiest breeds, easiest small dogs to train, and herding breeds for families, on the same basis as before: only what the AKC, the Kennel Club, the breed clubs and published studies say in the sourced breed profiles.
- **New picks:** small houses, Cesky Terrier, Cirneco dell'Etna, Kooikerhondje, Lakeland Terrier, Barbet, Standard Schnauzer; sofa companions, Cavalier, Greyhound, Skye Terrier, Biewer Terrier, Chow Chow, Neapolitan Mastiff, Basset Hound; non-sporting, Keeshond, Coton de Tulear, Bichon Frise, Löwchen, Poodle, American Eskimo Dog, Tibetan Spaniel, Finnish Spitz; toy dogs for winter, Papillon, Pomeranian, Biewer Terrier, Affenpinscher, Pekingese; healthiest, Lakeland Terrier, Lancashire Heeler, Jack Russell Terrier, Papillon, Lhasa Apso, Tibetan Spaniel, Löwchen, Welsh Springer Spaniel; small dogs to train, Papillon, Toy Fox Terrier, Miniature Schnauzer, Shetland Sheepdog, American Hairless Terrier, Rat Terrier, Cavalier, Löwchen; herding families, Collie, Old English Sheepdog, Shetland Sheepdog, Icelandic Sheepdog, Swedish Vallhund, Bearded Collie, Lancashire Heeler, Finnish Lapphund.
- The health page is renamed "Healthiest Dog Breeds: Lowest Chronic Health Risks" and no longer mentions cost, since no source gives cost figures; it says no breed is free of disease and lists each pick's known conditions. The toy-winter page says plainly that few toy breed sources mention cold. The small-dog training page's title now matches its eight picks.

## 2026-12-16 — Seven more breed rankings rebuilt from sources (second set)

- **Rebuilt:** low grooming, steady breeds for nervous owners, older owners, frequent travellers, runners and hikers, herding breeds for rural properties, and therapy and assistance work, on the same basis as the earlier twelve: only what the AKC, the Kennel Club and the breed clubs say in the sourced breed profiles, no PawLabs scores.
- **New picks:** low grooming, Cirneco dell'Etna, Azawakh, Basenji, Manchester Terrier, Danish-Swedish Farmdog, Whippet, Greyhound, American Hairless Terrier; nervous owners, Cavalier, Golden Retriever, Coton de Tulear, Basset Hound, Whippet, Poodle, Scottish Deerhound; older owners, Cavalier, Coton de Tulear, American Hairless Terrier, Tibetan Spaniel, Havanese, Maltese; travellers, Norfolk Terrier, Maltese, Toy Fox Terrier, Coton de Tulear, Lhasa Apso, Cavalier; runners and hikers, Entlebucher, Treeing Walker Coonhound, Dalmatian, Wirehaired Vizsla, English Foxhound, Brittany, Norwegian Buhund, German Wirehaired Pointer; rural herding, Border Collie, Australian Cattle Dog, Bouvier des Flandres, Swedish Vallhund, Pembroke Welsh Corgi, Australian Shepherd, Lancashire Heeler; therapy and assistance, Labrador, Pointer, Cavalier, Coton de Tulear, Keeshond, Soft Coated Wheaten, Shetland Sheepdog, Chinook.
- No flat-faced breed is ranked on these pages. The travel, older-owner and therapy pages say where the sources are thin: few profiles mention travel or older owners, and only the Labrador's mention assistance work.

## 2026-12-16 — Seven more breed rankings rebuilt from sources

- **Rebuilt:** homes with other pets, active families with older children, apartments with no yard, agility/obedience/scent work, first-time owners, home security, and hot climates. Like the first five, each was ordered on PawLabs' own 1–10 scores and now rests only on what the AKC, the Kennel Club and the breed clubs say, as recorded in the sourced breed profiles.
- **New picks:** other pets, Coton de Tulear, Cavalier, Golden Retriever, Biewer Terrier, Havanese, Keeshond, Toller, Bernese; older children, Wirehaired Pointing Griffon, Toller, Irish Setter, German Shorthaired Pointer, Vizsla, Chinook, Entlebucher, Soft Coated Wheaten; apartments, Coton de Tulear, Lhasa Apso, Maltese, Glen of Imaal, Chinese Crested, Whippet, English Toy Spaniel, Japanese Chin; dog sports, Border Collie, Shetland Sheepdog, Poodle, Welsh Springer, Malinois, Miniature American Shepherd, Papillon, Lagotto; first-time owners, Golden Retriever, Biewer Terrier, Havanese, Bichon Frise, Cavalier, Poodle, Labrador; home security, Doberman, Rottweiler, German Shepherd, Bullmastiff, Giant and Standard Schnauzer, Keeshond; hot climates, Sloughi, Azawakh, Basenji, Pharaoh Hound, Cirneco, Rhodesian Ridgeback, Xolo.
- The apartment list now ranks at most two flat-faced breeds, placed last with their breathing warnings; the old list was mostly flat-faced. The home-security page is reframed around alerting and deterrence, renamed "Best Watchdogs and Guard Dogs for Home Security", and leaves livestock guardians unranked. The hot-climate page says plainly that no source states heat tolerance for any breed: it ranks on stated origin and coat, with heat-safety advice.

## 2026-12-16 — Five breed rankings rebuilt from sources

- **Rebuilt:** Best Dogs for Full-Time Workers, Best Dog Breeds for Teens, Best Hound Breeds for Family Life, Best Dog Breeds for Families with Toddlers, and Best Dogs for Cold Climates. The old rankings were ordered on PawLabs' own 1–10 scores; the cold-climate list even ranked the Sicilian Cirneco dell'Etna, and the hound list covered only the first eight hounds alphabetically.
- Each ranking now explains its criteria and rests only on what the AKC, the Kennel Club and the breed clubs say, as recorded in the sourced breed profiles: for example, breed clubs that say a breed copes with being left while its owner works, or warn that it does not. Every pick ends with a sourced "think twice" drawback, and breeds the sources advise against are named with their reasons.
- **New picks:** full-time workers, Lhasa Apso, Greyhound, Pekingese, Chow Chow, Chinese Shar-Pei, French Bulldog; teens, Labrador, Golden Retriever, Keeshond, Poodle, Portuguese Water Dog, Wirehaired Pointing Griffon, Boxer; hounds, Beagle, Whippet, Basset Hound, Portuguese Podengo Pequeno, Cirneco dell'Etna, Redbone, Treeing Walker and Black and Tan Coonhounds; toddlers, Keeshond, Collie, Standard Schnauzer, Cocker Spaniel, Icelandic Sheepdog, Golden Retriever, Labrador; cold climates, Bernese Mountain Dog, Norwegian Buhund, Bergamasco, Samoyed, Alaskan Malamute, Tibetan Terrier, Chesapeake Bay Retriever, American Water Spaniel.
- `scripts/apply-comparison-rewrite.ts` can now replace a ranking's breed list along with its text. The toddler page's search title and description name the new top three.

## 2026-12-16 — Six most-visited comparisons, rewritten from sources

- **Rewritten:** Golden Retriever vs Labrador Retriever, Cavalier King Charles Spaniel vs English Toy Spaniel, Beagle vs Dachshund, Cardigan vs Pembroke Welsh Corgi, American Water Spaniel vs Boykin Spaniel, and Smooth vs Wire Fox Terrier. Their November rewrites were not checked against sources; these replace them, using only facts from the sourced breed profiles.
- The Corgi page's search description no longer says a Pembroke "usually" has almost no tail or promises an ear comparison; it now matches what the sources say (the AKC standard asks for a docked tail).

## 2026-12-16 — Five more searched-for comparisons, rewritten from sources

- **Rewritten:** Cane Corso vs Siberian Husky, Cairn Terrier vs Yorkshire Terrier, Belgian Malinois vs Belgian Tervuren, Chesapeake Bay Retriever vs Labrador Retriever, and Afghan Hound vs Basset Hound.
- Same method as the first four: only facts from the sourced breed profiles, AKC ratings out of 5, both sides' figures wherever breeds are compared on numbers, and a sources list. Where sources disagree, such as Malinois and Tervuren lifespans or Basset shedding, the articles give both.

## 2026-12-16 — Four searched-for comparisons, rewritten from sources

- **Rewritten:** German Shorthaired vs German Wirehaired Pointer, Whippet vs French Bulldog, Anatolian Shepherd Dog vs Bernese Mountain Dog, and Bedlington Terrier vs Jack Russell Terrier. These are the head-to-head comparisons with the most Google impressions that had not been rewritten before.
- The American Staffordshire vs Kerry Blue vs Airedale Terrier article was rewritten in the CMS too, but it stays retired: the site builds no page for it and its address still redirects to the terrier family ranking.
- Each now draws only on the sourced breed profiles: AKC ratings and standards, Kennel Club information, breed clubs, OFA statistics and published studies, with a sources list at the end. The old template text, which compared breeds on PawLabs scores, is gone.
- Titles are shortened to the breed names. New script: `scripts/apply-comparison-rewrite.ts`, which checks the CMS record has not changed since the draft was made.

## 2026-12-16 — Child-friendly scores: six breeds missed in the first pass

- The same AKC conversion, for six breeds whose FAQ answers word the AKC rating differently: Afghan Hound 5 → 6, American English Coonhound 7 → 6, Bernese Mountain Dog 9 → 8, English Setter 8 → 7, Finnish Spitz 6 → 8 and Labrador Retriever 9 → 8.
- Five comparisons that quoted these scores were corrected. The Jack Russell Terrier stays at 6: the AKC does not rate it, as it is not an AKC breed.

## 2026-12-16 — Child-friendly scores aligned with the AKC for every breed

- **Method:** the same conversion as the first 23 breeds, now applied site-wide: the AKC's "good with young children" rating of 1, 3, 4 or 5 out of 5 becomes 2, 6, 7 or 8 out of 10.
- **83 more breeds changed:** 61 raised and 22 lowered. Among them, the Golden Retriever, Newfoundland, Saint Bernard and Cavalier King Charles Spaniel go from 9 to 8, the Yorkshire Terrier from 5 to 8, the Spinone Italiano from 8 to 6, and the Chihuahua from 5 to 2.
- The Yorkshire Terrier's FAQ answer no longer says the site scores it lower than the AKC; it keeps the warning about its size.
- 33 comparisons that quoted the old scores, or compared breeds on them, were corrected to match.

## 2026-12-16 — Child-friendly scores aligned with the AKC

- **Method:** each score now follows the AKC's "good with young children" rating, converted to the site's 1–10 scale: 3 of 5 → 6, 4 of 5 → 7, 5 of 5 → 8.
- **Lowered to 6/10:** Great Pyrenees and English Springer Spaniel (from 8); Gordon Setter, Dalmatian, Greyhound, Irish Wolfhound, Scottish Deerhound, Bouvier des Flandres, Chinese Crested, Tibetan Terrier, Pointer and Grand Basset Griffon Vendéen (from 7).
- **Raised to 8/10:** Standard Schnauzer, Wire Fox Terrier, American Hairless Terrier and Lancashire Heeler (from 6); Bearded Collie, Chinook, English Foxhound, Harrier and Danish-Swedish Farmdog (from 7).
- **Raised to 7/10:** Cirneco dell’Etna and Manchester Terrier (from 6).
- The FAQ answers quote the new scores, and four comparisons that quoted the old ones were corrected: Miniature vs Standard Schnauzer, English vs Welsh Springer Spaniel, American Hairless vs Norwich vs Airedale Terrier, and Gordon vs Irish Red and White Setter.

## 2026-12-16 — Russian Toy profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Russian Toy Club of America, the Russian Toy Club UK, the Kennel Club's 2021 breed health plan and the OFA.
- **Weight:** 3–6 → 3–6½ pounds (the standards' maximum). **Lifespan:** 12–15 → 12–14 years (AKC; the RTCA gives 10–12, and the Kennel Club over 12).
- **Shedding kept at 3/10** although the AKC scores it 3 of 5: the breed club says both coats shed minimally. Energy 6/10, barking 7/10 and child-friendly 5/10 kept. Height unchanged.
- New: the Russian history and Soviet revival, both coat varieties, temperament, exercise and harness advice, training, barking, grooming, dental problems, CHIC tests, OFA results and the Kennel Club health plan.## 2026-12-16 — Sloughi profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Sloughi Association, the OFA and published research.
- **Weight:** 35–50 → 40–65 pounds (AKC breed page). **Energy:** 7/10 → 8/10 (AKC 4 of 5; the Kennel Club suggests more than two hours a day).
- **Shedding kept at 3/10** although the AKC scores it 3 of 5: the breed club says Sloughis shed very little. Barking 2/10 and child-friendly 5/10 kept. Height and lifespan unchanged.
- New: the North African history, temperament, exercise, training, grooming, the CHIC tests, and the PRA and thyroid studies.## 2026-12-16 — Grand Basset Griffon Vendéen profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Grand Basset Griffon Vendéen Club of America, the OFA and published research.
- **Height:** 15–18 → 15½–18 inches (AKC standard). **Lifespan:** 12–14 → 13–15 years (AKC). **Energy:** 7/10 → 9/10 (AKC 5 of 5; the Kennel Club suggests more than two hours a day). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 7/10 (AKC 4 of 5; voice freely used).
- Child-friendly 7/10 kept. Weight unchanged.
- New: the Vendée history and split from the Petit, temperament, exercise, training and barking, grooming, OFA results, and the leg length and muscular dystrophy studies.## 2026-12-16 — Skye Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Skye Terrier Club of America, the OFA, McMillan et al. 2024 and published research.
- **Weight:** 25–40 → 30–45 pounds (breed club females 30–32; AKC breed page males 35–45). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5, occasional).
- Energy 6/10 and child-friendly 5/10 kept. Height and lifespan unchanged.
- New: the Isle of Skye history, coat and colours, temperament, exercise and growth-plate advice, training, grooming, back and cancer risks, OFA results, the elbow, ABCB1 and liver studies, and the UK median lifespan of 12.4 years.## 2026-12-16 — Pumi profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Hungarian Pumi Club of America, the OFA and published research.
- **Height:** 15–18 → 15–18½ inches (AKC standard). **Shedding:** 3/10 → 2/10 (AKC 1 of 5; the AKC and Kennel Club say the Pumi does not shed).
- **Barking kept at 7/10** although the AKC scores it 3 of 5: the Kennel Club standard calls the Pumi somewhat vocal, the FCI standard rather noisy, and the AKC itself says Pumik enjoy using their voices.
- Energy 9/10 and child-friendly 6/10 kept. Weight and lifespan unchanged.
- New: the Hungarian history, the curly coat and its care, temperament, exercise, training, CHIC tests, OFA results, and the Swedish hip, weight and other studies.## 2026-12-16 — Sealyham Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Sealyham Terrier Club, the OFA, McMillan et al. 2024 and published research.
- **Shedding:** 3/10 → 2/10 (the AKC text, the Kennel Club and the breed club all say the coat does not shed, though the AKC's 1–5 score is 3). **Barking:** 6/10 → 7/10 (AKC 4 of 5; a big-dog bark).
- Energy 6/10 and child-friendly 6/10 kept. Size and lifespan unchanged.
- New: the Welsh history, size and coat, temperament, exercise, training, grooming, CHIC tests, OFA lens luxation results, the breed club's health list, the genetic diversity study, and the UK median lifespan of 13.1 years.## 2026-12-16 — Toy Fox Terrier profile, checked against sources

- Rewritten from the AKC standard, the AKC breed page, the American Toy Fox Terrier Club, the OFA, McMillan et al. 2024 and published research. The Kennel Club and FCI do not recognise the breed.
- **Height:** 8–11 → 8½–11½ inches (AKC standard). **Weight:** 3–7 → 4–9 pounds (AKC breed page). **Shedding:** 4/10 → 6/10 (AKC 3 of 5).
- Energy 8/10, barking 7/10 and child-friendly 6/10 kept. Lifespan unchanged.
- New: the American history, coat and colours, temperament, exercise, training, grooming, obesity risk, CHIC tests, OFA results, the congenital hypothyroidism study, and the UK median lifespan of 12.9 years.## 2026-12-16 — Norwegian Lundehund profile, checked against sources

- Rewritten from the AKC and FCI standards, the AKC breed page, the Norwegian Lundehund Association of America, the OFA and published research. The Kennel Club does not recognise the breed.
- **Weight:** 13–15 → 12–18 pounds (AKC breed page). **Energy:** 7/10 → 6/10 (AKC 3 of 5, "medium to high energy"). **Barking:** 6/10 → 7/10 (AKC 4 of 5).
- Shedding 6/10 and child-friendly 6/10 kept. Height and lifespan unchanged.
- New: the puffin-hunting history and near-extinction, the breed's unique anatomy, temperament, exercise, training, grooming, protein-losing enteropathy, CHIC tests, and the genetic diversity studies.## 2026-12-16 — Pyrenean Shepherd profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Pyrenean Shepherd Club of America, the OFA and published research.
- **Lifespan:** 12–16 → 15–17 years (the breed club's figure; the AKC gives 17–19 and the Kennel Club over 12).
- Energy 9/10, shedding 6/10, barking 7/10 and child-friendly 6/10 kept. Size unchanged.
- New: the Pyrenean history, both varieties and how the Kennel Club and FCI split them, temperament, exercise, training, grooming, CHIC tests, OFA results and the French genetic diversity studies.## 2026-12-16 — Plott Hound profile, checked against sources

- Rewritten from the AKC standard, the AKC breed page and articles, the OFA and published research. The Kennel Club and FCI do not recognise the breed.
- **Barking:** 6/10 → 7/10 (AKC 4 of 5; the AKC says Plotts bay freely at home).
- Energy 8/10, shedding 4/10 and child-friendly 6/10 kept. Size and lifespan unchanged.
- New: the Plott family history and state-dog status, temperament differences between strains, exercise, training, barking, grooming, the lack of CHIC tests, and the MPS 1 and DNA screening studies.## 2026-12-16 — Portuguese Podengo Pequeno profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Portuguese Podengo Pequenos of America, the OFA and published research.
- **Shedding:** 4/10 → 6/10 (AKC 3 of 5; the Kennel Club says the breed sheds). **Barking:** 7/10 → 5/10 (AKC 3 of 5).
- Energy 8/10 and child-friendly 6/10 kept. Size and lifespan unchanged.
- New: the ancient history and how the Kennel Club and FCI classify the breed, both coat types, temperament, exercise, training, grooming, CHIC tests, OFA results, and the lens luxation study.## 2026-12-16 — Lancashire Heeler profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the United States Lancashire Heeler Club, the OFA, McMillan et al. 2024 and published research.
- **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 7/10 (AKC 4 of 5).
- Energy 8/10 and child-friendly 6/10 kept. Size and lifespan (AKC 12–15 years) unchanged; the article adds the UK median of 15.4 years.
- New: the Ormskirk history, temperament, exercise, training, grooming, CHIC tests, eye disease research, OFA results, genetic diversity, and the longest median lifespan in the 2024 UK study.## 2026-12-16 — Norwegian Buhund profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Norwegian Buhund Club of America, the OFA and published research.
- **Height:** 16–18 → 16–18½ inches (AKC standard). **Shedding:** 7/10 → 6/10 (AKC 3 of 5; heavy only during the yearly sheds).
- Energy 8/10, barking 7/10 and child-friendly 7/10 kept. Weight and lifespan unchanged.
- New: the farm-dog history, temperament, exercise, training, barking, grooming, CHIC tests, cataract and ataxia research, and OFA results.## 2026-12-16 — Löwchen profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Löwchen Club of America, the OFA, McMillan et al. 2024 and published research.
- **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- Energy 6/10, shedding 3/10 and child-friendly 8/10 kept. Size and lifespan unchanged.
- New: the debated origins, the lion clip, temperament, exercise, training and barking, grooming, the AKC hypoallergenic listing, CHIC tests, OFA results, PRA research, and the UK median lifespan of 13.9 years.## 2026-12-16 — Manchester Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page (Standard variety), the American Manchester Terrier Club, the OFA, McMillan et al. 2024 and published research.
- **Lifespan:** 14–16 → 15–17 years (AKC; the UK study found a median of 13 for the Toy variety). **Energy:** 7/10 → 8/10 (AKC 4 of 5).
- Shedding 4/10, barking 6/10 (AKC 4 of 5, but the breed club says Manchesters are generally not yappy) and child-friendly 6/10 kept. Size unchanged.
- New: the Manchester mill-town history, temperament and prey drive, exercise, training, grooming, CHIC tests, the juvenile cardiomyopathy gene, OFA results and Legg-Calvé-Perthes research.## 2026-12-16 — Mudi profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Mudi Club of America, the OFA and published research.
- **Height:** 15–18 → 15–18½ inches (AKC breed page). **Shedding:** 5/10 → 4/10 (AKC 2 of 5; the club says light to average). **Barking:** 6/10 → 7/10 (AKC 4 of 5; the club says the Mudi does like to bark).
- Energy 9/10 and child-friendly 6/10 kept. Weight and lifespan unchanged.
- New: the Hungarian history and post-war revival, temperament, exercise, training, barking, grooming, CHIC tests, OFA results, and the merle and inbreeding studies.## 2026-12-16 — Harrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Harrier Club of America, the OFA and published research.
- **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 8/10 (AKC 5 of 5; the breed club says Harriers can be talkative).
- Energy 8/10 and child-friendly 7/10 kept. Size and lifespan unchanged.
- New: the medieval history, temperament with dogs and people, exercise and fencing, training, coat and ear care, CHIC tests, OFA results and genetic screening.## 2026-12-16 — English Foxhound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the OFA, McMillan et al. 2024 and published research.
- **Height:** 21–25 → 23–25 inches (Kennel Club and FCI; AKC page 24). **Energy:** 9/10 → 8/10 (AKC 4 of 5; the Kennel Club suggests more than two hours a day). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 7/10 → 8/10 (AKC 5 of 5).
- Child-friendly 7/10 kept. Weight and lifespan unchanged.
- New: the 17th-century history and George Washington link, temperament with dogs and children, exercise and space needs, training, coat and ear care, bloat, published case reports, and the UK median lifespan of 13 years.## 2026-12-16 — Dandie Dinmont Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Dandie Dinmont Terrier Club of America, the OFA, McMillan et al. 2024 and published research.
- **Shedding:** 3/10 → 2/10 (AKC 2 of 5; the AKC text, the Kennel Club and the breed club all say the coat does not shed). **Barking:** 6/10 → 5/10 (AKC 3 of 5; the club says Dandies do not bark excessively).
- Energy 6/10 and child-friendly 6/10 kept. Size and lifespan unchanged.
- New: the Border and Walter Scott history, temperament, exercise and build, training, coat stripping, glaucoma research, the club's 2022 health survey, liver shunts, and the UK median lifespan of 12.8 years.## 2026-12-16 — Danish-Swedish Farmdog profile, checked against sources

- Rewritten from the AKC and FCI standards, the AKC breed page, the Danish/Swedish Farmdog Club of America, the OFA and published research. The Kennel Club does not recognise the breed.
- **Height:** 12–15 → 12½–14½ inches (AKC breed page). **Weight:** 15–25 → 15–20 pounds (AKC breed page). **Lifespan:** 12–15 → 11–13 years (AKC). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- Energy 8/10, shedding 4/10 and child-friendly 7/10 kept.
- New: the Danish Pincher history and revival, temperament, exercise, grooming, hip dysplasia figures from Sweden and Norway, OFA results, mast cell tumour risk and genetic diversity.## 2026-12-16 — Icelandic Sheepdog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Icelandic Sheepdog Association of America, the OFA and published research.
- **Height:** 16–18 → 16½–18 inches (AKC standard). **Weight:** 20–30 → 25–30 pounds (AKC breed page). **Shedding:** 7/10 → 6/10 (AKC 3 of 5, "a fair amount"). **Barking:** 6/10 → 7/10 (AKC 4 of 5).
- Energy 8/10 and child-friendly 8/10 kept. Lifespan unchanged.
- New: the Viking history and near-extinction, temperament with children, dogs and visitors, exercise, training, coat care, CHIC tests, OFA results, and the genetic diversity and cataract studies.## 2026-12-16 — Chinook profile, checked against sources

- Rewritten from the AKC standard and breed page, the Chinook Owners Association, the Chinook Club of America, the OFA and published research. The Kennel Club and FCI do not recognise the breed.
- **Height:** 21–27 → 22–27 inches (AKC standard). **Weight:** 55–90 → 50–90 pounds (AKC breed page). **Energy:** 8/10 → 7/10 (AKC 3 of 5, but its own text describes "a tremendous amount of energy"). **Barking:** 3/10 → 4/10 (AKC 5 of 5, but both breed clubs say Chinooks are generally quiet and talk rather than bark).
- Shedding 6/10 and child-friendly 7/10 kept. Lifespan unchanged.
- New: the Walden history and near-extinction, temperament with children and dogs, exercise, training, coat care, CHIC tests, the movement-disorder and genetic-diversity studies, and the club survey.## 2026-12-16 — Canaan Dog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Canaan Dog Club of America, the OFA and McMillan et al. 2024.
- **Energy:** 7/10 → 6/10 (AKC 3 of 5). **Shedding:** 6/10 → 8/10 (AKC 4 of 5). **Barking:** 6/10 → 8/10 (AKC 5 of 5; the standard says "very vocal, persistent").
- Child-friendly 5/10 kept (AKC 3 of 5). Size and lifespan unchanged.
- New: the ancient and modern history, temperament and territoriality, exercise, training, coat care, CHIC tests, OFA results including degenerative myelopathy, and the UK median lifespan of 12 years.## 2026-12-16 — Cirneco dell’Etna profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Cirneco dell’Etna Club of America, the OFA and published research.
- **Weight:** 18–27 → 19–28 pounds (AKC breed page). **Lifespan:** 12–15 → 15–16 years (AKC). **Energy:** 7/10 → 6/10 (AKC 3 of 5). **Shedding:** 4/10 → 3/10 (AKC 1 of 5; the Kennel Club says it sheds).
- Barking 3/10 and child-friendly 6/10 kept. Height unchanged.
- New: the Sicilian history, temperament and prey drive, exercise and fencing, training, coat care, the club's health statement, OFA results, and the 2018 and 2024 genetic studies.## 2026-12-16 — Bergamasco Sheepdog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Bergamasco Sheepdog Club of America and the OFA.
- **Height:** 21–24 → 21–25 inches (AKC standard). **Barking:** 5/10 → 2/10 (AKC 1 of 5, "only to alert").
- Energy 6/10, shedding 2/10 and child-friendly 6/10 kept. Weight and lifespan unchanged.
- New: the Bergamo history, the three-hair coat and flocks, temperament, shared exercise, training, coat care, the club's health statement and OFA hip and elbow figures.## 2026-12-16 — Biewer Terrier profile, checked against sources

- Rewritten from the revised 2026 AKC standard, the AKC breed page, the Biewer Terrier Club of America, the OFA and published research. The Kennel Club and FCI do not recognise the breed.
- **Shedding:** 3/10 → 2/10 (AKC 1 of 5). **Barking:** 7/10 → 5/10 (AKC 3 of 5; the AKC says it is not a constant barker).
- Energy 6/10 and child-friendly 6/10 kept (AKC 3 of 5 for both). Size and lifespan unchanged; the 2026 standard's 8–10 inches is noted next to the AKC page's 7–11.
- New: the German origin and DNA study, temperament with children and pets, exercise, training and housetraining, coat care and allergies, digestive and dental notes, CHIC tests, kneecap figures and the CDDY study.## 2026-12-16 — Belgian Laekenois profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Belgian Laekenois Association and the OFA.
- **Barking:** 6/10 → 5/10 (AKC 3 of 5, "occasional").
- Energy 8/10, shedding 6/10 and child-friendly 6/10 kept (AKC 4, 3 and 3 of 5). Size and lifespan unchanged.
- New: the Belgian history and AKC recognition, temperament with strangers and family, exercise, training and socialisation, coat care, health tests, OFA hip, elbow and eye figures, and a note that no published study covers the Laekenois itself.
- Left out: the AKC's claim that it was a Belgian queen's favourite breed, which the breed club says no primary record supports.## 2026-12-16 — Azawakh profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Azawakh Association and the OFA.
- **Height:** 24–29 → 23.5–29 inches (AKC breed page and Kennel Club). **Weight:** 37–55 → 33–55 pounds (AKC standard). **Energy:** 8/10 → 6/10 (AKC 3 of 5). **Barking:** 3/10 → 2/10 (AKC 1 of 5, "only to alert").
- Shedding 3/10 kept (AKC 2 of 5; the Kennel Club says it does not shed). Child-friendly 5/10 kept (AKC 3 of 5, with supervision). Lifespan unchanged.
- New: the Tuareg history and AKC recognition, temperament with strangers, exercise, positive training, coat care, the club's list of health issues, and a note that no published study covers the breed.## 2026-12-16 — American Water Spaniel profile, checked against sources

- Rewritten from the AKC and FCI standards, the AKC breed page, the Kennel Club, the American Water Spaniel Club, the OFA and published research.
- **Energy:** 8/10 → 6/10 (AKC 3 of 5). **Shedding:** 6/10 → 3/10 (AKC 1 of 5 and the Kennel Club says it does not shed; kept above 2 because the AKC's own grooming advice mentions a shedding season).
- Barking 5/10 and child-friendly 7/10 kept (AKC 3 of 5 for both; the club says the breed is good with children when socialised and supervised). Size and lifespan unchanged.
- New: the Great Lakes history and rarity, temperament, exercise needs, training, coat care, CHIC tests, hip, DM, eye and heart figures, and the club's notes on alopecia.## 2026-12-16 — Barbet profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Barbet Club of America and the OFA.
- **Height:** 19–24 → 19–24.5 inches (AKC standard). **Energy:** 8/10 → 6/10 (AKC 3 of 5; the AKC calls it calm once exercised). **Shedding:** 3/10 → 2/10 (AKC 1 of 5).
- Barking 5/10 and child-friendly 7/10 kept (AKC 3 of 5 for both; the club says most Barbets have a natural affinity for children). Weight and lifespan unchanged.
- New: the French history and near-extinction, temperament with children and dogs, exercise and water work, training, coat care, allergies, CHIC tests, and OFA hip, elbow and PRA figures.## 2026-12-16 — American Hairless Terrier profile, checked against sources

- Rewritten from the AKC standard and breed page, the American Hairless Terrier Club of America, the OFA and published research. The Kennel Club and FCI do not recognise the breed.
- **Height:** 10–16 → 12–16 inches (AKC standard). **Weight:** 12–16 → 12–28 pounds (AKC breed page and club). **Energy:** 8/10 → 6/10 (AKC 3 of 5, "only moderate exercise needs"). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- Shedding 1/10 and child-friendly 6/10 kept. Lifespan unchanged.
- New: the Louisiana origin, both coat varieties, temperament, exercise and indoor living, training, sun and skin care, allergy advice, CHIC tests, OFA results and the SGK3 genetics study.## 2026-12-16 — Otterhound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Otterhound Club of America, the UK Otterhound Club, the OFA and published research.
- **Energy:** 7/10 → 6/10 (AKC 3 of 5; the UK club says they do not need masses of exercise). **Shedding:** 5/10 → 4/10 (AKC 2 of 5). **Barking:** 6/10 → 8/10 (AKC 5 of 5).
- Child-friendly 6/10 kept (AKC 3 of 5). Size and lifespan unchanged. The UK lifespan study does not report this breed; the club survey's 9.4-year average is shown alongside the AKC range.
- New: the medieval history and rarity, temperament, exercise, training, coat and beard care, CHIC tests, hip and elbow figures, Glanzmann's thrombasthenia, and the 2024 owner survey.## 2026-12-16 — Sussex Spaniel profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Sussex Spaniel Club of America, the OFA, published research, the 2004 Kennel Club survey and McMillan et al. 2024.
- **Lifespan:** 11–13 → 13–15 years (AKC; UK median 13.5). **Barking:** 5/10 → 7/10 (AKC 4 of 5; bred to bark to mark their position).
- Energy 6/10, shedding 6/10 and child-friendly 7/10 kept. Size unchanged; the Kennel Club's larger standard is noted.
- New: the Sussex history, temperament and resource guarding, puppy exercise limits, training and housetraining, coat care, PDP1, hip and elbow figures, and both lifespan studies.## 2026-12-16 — Glen of Imaal Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Glen of Imaal Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 12–14 → 12.5–14 inches (AKC standard). **Barking:** 6/10 → 3/10 (AKC 2 of 5; the club says Glens are inclined not to bark much).
- Energy 6/10, shedding 4/10 and child-friendly 6/10 kept (AKC 3, 2 and 3 of 5). Weight and lifespan unchanged.
- New: the Wicklow history and US recognition, temperament with children and dogs, puppy joint care, training, coat care, CHIC tests, cone-rod dystrophy, hip, elbow and lameness figures, and the UK median lifespan of 12.1 years.## 2026-12-16 — Field Spaniel profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Field Spaniel Society of America, the OFA, the 2004 Kennel Club survey and McMillan et al. 2024.
- **Lifespan:** 12–14 → 12–13 years (AKC; UK median 13.1). **Energy:** 8/10 → 6/10 (AKC 3 of 5). **Shedding:** 5/10 → 6/10 (AKC 3 of 5, "perpetually shedding"). **Barking:** 4/10 → 5/10 (AKC 3 of 5).
- Child-friendly 8/10 kept (AKC 5 of 5). Size unchanged.
- New: the show-ring history and rescue of the breed, temperament, exercise and city living, training, coat care, CHIC tests, the 2023 heart clinic, hip and thyroid figures, and both lifespan studies.## 2026-12-16 — Finnish Lapphund profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Finnish Lapphund Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 8/10 → 6/10 (AKC 3 of 5; the AKC calls them calm dogs with moderate exercise needs). **Barking:** 6/10 → 8/10 (AKC 5 of 5).
- Shedding 8/10 and child-friendly 7/10 kept (AKC 4 of 5 for both). Size and lifespan unchanged.
- New: the Sami history, temperament, exercise, training and socialisation, coat care, CHIC tests, Finnish hip dysplasia figures, Pompe disease and PRA, and the UK median lifespan of 13.8 years.## 2026-12-16 — Cesky Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Cesky Terrier Fanciers Association and the OFA.
- **Weight:** 13–22 → 14–24 pounds (AKC standard's outer range).
- Energy 6/10, shedding 3/10 and barking 5/10 kept (AKC 3, 2 and 3 of 5; sources disagree on whether the breed sheds). Child-friendly 7/10 is below the AKC's 5 of 5; flagged for review. Height and lifespan unchanged. No peer-reviewed breed figures and no UK lifespan figure exist.
- New: the Horak history and recognition dates, temperament, exercise, training, clipping, Scottie cramp, CHIC tests and the owner-survey lens-luxation note.## 2026-12-16 — American Foxhound profile, checked against sources

- Rewritten from the AKC and FCI standards, the AKC breed page and article, the OFA and published research. The Kennel Club does not recognise the breed.
- **Weight:** 60–75 → 60–70 pounds (AKC breed page). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 7/10 → 8/10 (AKC 5 of 5).
- Energy 8/10 kept (AKC 4 of 5). Child-friendly 7/10 is below the AKC's 5 of 5; flagged for review. Height and lifespan unchanged. No OFA statistics or UK lifespan figure exist for the breed.
- New: the Washington and Virginia history, temperament, exercise, training, coat care, health testing and the leishmaniasis research.## 2026-12-16 — Irish Red and White Setter profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Irish Red and White Setter Association of America, the OFA and published studies.
- **Height:** 22–26 → 22.5–26 inches (standard). **Weight:** 45–70 → 35–60 pounds (AKC breed page). **Shedding:** 6/10 → 4/10 (AKC 2 of 5). **Barking:** 4/10 → 5/10 (AKC 3 of 5).
- Energy 9/10 and child-friendly 8/10 kept (AKC 5 of 5 for both). Lifespan unchanged. The UK lifespan study does not report this breed.
- New: the Irish history and AKC recognition, temperament, exercise and puppy joint care, training, coat care, CHIC tests, CLAD carrier studies, hip, eye and cancer figures.## 2026-12-16 — Black and Tan Coonhound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Black and Tan Coonhound Club, the OFA and published research.
- **Energy:** 8/10 → 6/10 (AKC 3 of 5; the AKC says the breed needs a moderate amount of exercise).
- Shedding 6/10 and barking 7/10 kept (AKC 3 and 4 of 5). Child-friendly 7/10 is below the AKC's 5 of 5; flagged for review. Size and lifespan unchanged. The UK lifespan study does not report this breed.
- New: the frontier history and 1945 AKC registration, temperament, exercise and fencing, training, coat care, CHIC tests, hip and ear figures, and the factor XIII finding.## 2026-12-16 — Clumber Spaniel profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Clumber Spaniel Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 3/10 → 2/10 (AKC 1 of 5).
- Shedding 7/10 kept, above the AKC's 3 of 5, because the breed club says Clumbers shed a lot, year-round. Child-friendly 7/10 is above the AKC's 3 of 5; flagged for review. Size and lifespan unchanged.
- New: the Clumber Park history, temperament, exercise, training, coat and fold care, CHIC tests, hip, entropion and PDP1 figures, and the UK median lifespan of 12.3 years.## 2026-12-16 — Irish Water Spaniel profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Irish Water Spaniel Club of America, the OFA, the 2004 Kennel Club health survey and McMillan et al. 2024.
- **Barking:** 5/10 → 3/10, one above the AKC's 1 of 5 because the club says an IWS will alert you to strangers.
- Energy 8/10 kept, above the AKC's 3 of 5, because the AKC's own text calls the breed high-energy and the Kennel Club suggests more than two hours of exercise a day. Shedding 3/10 kept (AKC 1 of 5; the club says they do shed). Lifespan 10–12 years kept, between the AKC's 12–13 and the UK median of 10.8. Child-friendly 7/10 is above the AKC's 3 of 5; flagged for review.
- New: the Irish history and McCarthy's Boatswain, temperament, exercise, training, coat care and the shedding debate, drug sensitivities, CHIC tests, hip, elbow, cancer and seizure figures, and the lifespan studies.## 2026-12-16 — Bluetick Coonhound profile, checked against sources

- Rewritten from the AKC standard and breed page, the National Bluetick Coonhound Association flyer, the OFA and published studies. The Kennel Club and FCI do not recognise the breed.
- **Shedding:** 4/10 → 6/10 (AKC 3 of 5). **Barking:** 9/10 → 8/10, one above the AKC's 4 of 5 because the AKC's own text describes loud baying.
- Energy 8/10 and child-friendly 6/10 kept (AKC 4 and 3 of 5). Size and lifespan unchanged.
- New: the Lafayette and Tennessee history, temperament, exercise, training, coat care, bloat, hip figures, and the blastomycosis and hookworm risk studies.## 2026-12-16 — Smooth Fox Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Fox Terrier Club flyer, the OFA and published studies.
- **Shedding:** 4/10 → 6/10 (AKC 3 of 5; the Kennel Club says the breed sheds). **Barking:** 7/10 → 8/10 (AKC 5 of 5).
- Energy 8/10 and child-friendly 6/10 kept (AKC 4 and 3 of 5). Size and lifespan unchanged. The UK lifespan study does not report this breed.
- New: the foxhunting history and 1876 standard, temperament, exercise and fencing, training, coat care, CHIC tests and OFA figures, and the cataract, myasthenia and ataxia research.## 2026-12-16 — Petit Basset Griffon Vendéen profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Petit Basset Griffon Vendéen Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 7/10 → 8/10 (AKC 4 of 5). **Shedding:** 5/10 → 4/10 (AKC 2 of 5; the Kennel Club says the breed sheds). **Barking:** 7/10 → 8/10 (AKC 5 of 5).
- Lifespan 12–14 years kept, matching the breed club; the AKC's 14–16 and the UK median of 13.7 are both reported. Child-friendly 7/10 is below the AKC's 5 of 5; flagged for review.
- New: the Vendée history and the 1975 split, temperament, lead-only exercise and fencing, training, coat care, glaucoma, epilepsy, hip and eye figures, and the UK median lifespan.## 2026-12-16 — Lakeland Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the United States Lakeland Terrier Club, the OFA and McMillan et al. 2024.
- **Energy:** 8/10 → 6/10 (AKC 3 of 5; the AKC says properly raised Lakelands are not hyperactive). **Barking:** 7/10 → 5/10 (AKC 3 of 5).
- Shedding 3/10 kept, between the AKC's 2 of 5 and the Kennel Club's "does not shed". Child-friendly 6/10 kept (AKC 3 of 5).
- New: the Lake District history, temperament, exercise and mental stimulation, training, coat care and the dander note, health statements and the club's 2020 survey, and the UK median lifespan of 14.2 years.## 2026-12-16 — Kerry Blue Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the United States Kerry Blue Terrier Club, the OFA, published studies and McMillan et al. 2024.
- **Height:** 17–19 → 17.5–19.5 inches (AKC preferred range). **Energy:** 7/10 → 8/10 (AKC 4 of 5).
- Shedding 2/10 kept (AKC 1 of 5). Barking 6/10 kept just below the AKC's 4 of 5 because the club says a properly trained Kerry should do no unnecessary barking. Child-friendly 6/10 is below the AKC's 4 of 5; flagged for review.
- New: the County Kerry history, temperament with children and other dogs, exercise, training, grooming and allergy note, CHIC tests, cerebellar abiotrophy, degenerative myelopathy, mammary tumour and hip figures, and the UK median lifespan of 12.4 years.## 2026-12-16 — Australian Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Australian Terrier Club of America, the OFA and published studies.
- **Weight:** 12–14 → 14–20 pounds (AKC breed page 15–20; Kennel Club about 14). **Lifespan:** 12–15 → 11–15 years (AKC). **Shedding:** 4/10 → 3/10 (AKC 1 of 5; the club says Aussies shed their undercoat but not profusely). **Barking:** 7/10 → 5/10 (AKC 3 of 5; the club says Aussies are not yappers).
- Energy 7/10 kept above the AKC's 3 of 5 because the AKC's own text calls the breed very active. Child-friendly 6/10 is below the AKC's 5 of 5; flagged for review.
- New: the settler history and recognition dates, temperament with children and other dogs, exercise and prey drive, training, grooming, CHIC tests, the breed's high diabetes risk and kneecap figures. No UK median lifespan is available for this breed.## 2026-12-16 — Pharaoh Hound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Pharaoh Hound Club of America, the OFA and McMillan et al. 2024.
- **Lifespan:** 11–14 → 12–14 years (AKC; the UK median of 10 years rests on only 23 deaths).
- Energy 8/10 and child-friendly 6/10 kept (AKC 4 and 3 of 5). Shedding 4/10 kept below the AKC's 3 of 5 because the club says the coat sheds very little. Barking 6/10 kept above the AKC's 3 of 5 because the club says the breed is known for its barking.
- New: the Phoenician and Malta history, temperament, fenced exercise and unreliable recall, grooming, CHIC tests and results, cancer and anaesthesia notes, and the UK lifespan figure.## 2026-12-16 — Entlebucher Mountain Dog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the National Entlebucher Mountain Dog Association, the OFA and published studies.
- **Height:** 16–20 → 16.5–20.5 inches (AKC standard). **Lifespan:** 11–15 → 11–13 years (AKC). **Barking:** 7/10 → 5/10 (AKC 3 of 5; the club says an Entle usually barks for a reason).
- Energy 9/10 and shedding 6/10 kept (AKC 5 and 3 of 5). Child-friendly 7/10 is above the AKC's 3 of 5; flagged for review.
- New: the Swiss cattle-dog history, temperament with children, strangers and other dogs, exercise, training, grooming, CHIC tests, ectopic ureter and eye studies, and hip figures. No UK median lifespan is available for this breed.## 2026-12-16 — Miniature Bull Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Miniature Bull Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 11–14 → 11–13 years (AKC). **Energy:** 7/10 → 8/10 (AKC 4 of 5). **Barking:** 6/10 → 8/10 (AKC 5 of 5).
- Shedding 4/10 and child-friendly 6/10 kept (AKC 2 and 3 of 5).
- New: the ratter history and recognition dates, temperament with children and other dogs, puppy exercise and sudden lameness, training, the twice-yearly shed, the club's DNA tests, lens luxation, laryngeal paralysis and heart figures, Breed Watch, and the UK median lifespan of 12.2 years.## 2026-12-16 — Berger Picard profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Berger Picard Club of America and the OFA.
- **Lifespan:** 12–15 → 12–13 years (AKC). **Barking:** 6/10 → 4/10 (AKC 2 of 5; the club says Picards are not excessive barkers).
- Energy 8/10 and child-friendly 6/10 kept (AKC 4 and 3 of 5). Shedding 5/10 kept just below the AKC's 3 of 5 because the club says the coat sheds only twice a year.
- New: the Picardy history and near-extinction, temperament, exercise and prey drive, training, seasonal grooming, CHIC tests, the sighthound anaesthesia advice, PRA, and hip, elbow and heart figures. No UK median lifespan is available for this breed.## 2026-12-16 — Welsh Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Welsh Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 14–15 → 14–15.5 inches (AKC 15 to 15½ for males; Kennel Club up to 39 cm). **Shedding:** 3/10 → 4/10 (AKC 2 of 5).
- Energy 8/10 and barking 7/10 kept (AKC 4 of 5 each). Child-friendly 6/10 is below the AKC's 5 of 5; flagged for review.
- New: the northern Wales history, temperament, exercise and fencing, training, coat care, health screening, lens luxation, paroxysmal dyskinesia and hip figures, and the UK median lifespan of 13.8 years.## 2026-12-16 — Ibizan Hound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Ibizan Hound Club of the United States, the OFA and published studies.
- **Height:** 22–27 → 22.5–27.5 inches (AKC standard). **Weight:** 45–65 → 45–50 pounds (the AKC's average weights; no source supports 65). **Energy:** 8/10 → 9/10 (AKC 5 of 5).
- Shedding 4/10, barking 5/10 and child-friendly 6/10 kept (AKC 2, 3 and 3 of 5).
- New: the Phoenician and Ibiza history, temperament, jumping and fencing, prey drive and off-lead safety, coat care, the five CHIC tests and their results, leishmaniosis and cerebellar disease. No UK median lifespan is available for this breed.## 2026-12-16 — Norfolk Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the UK Norfolk Terrier Club, the Norfolk Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 7/10 → 8/10 (AKC 4 of 5). **Barking:** 6/10 → 7/10 (AKC 4 of 5). **Shedding:** 3/10 → 4/10, level with the Norwich Terrier, which has the same AKC score (3 of 5) and the same hand-stripped coat.
- Child-friendly 6/10 is below the AKC's 5 of 5; flagged for review.
- New: the Jones Terrier history and the Norwich split, temperament, exercise and prey drive, training, hand-stripping, CHIC tests, mitral valve disease studies, hip figures, ichthyosis, and the UK median lifespan of 13.5 years.## 2026-12-16 — Norwich Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Norwich Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 7/10 → 8/10 (AKC 4 of 5).
- Shedding 4/10 kept below the AKC's 3 of 5 because the breed club says shedding is minimal with a hand-stripped coat. Barking 6/10 kept below the AKC's 4 of 5 because the club calls Norwich quieter than some other breeds. Child-friendly 7/10 is below the AKC's 5 of 5; flagged for review.
- New: the Cambridge and Norwich history and the Norfolk split, temperament, exercise and prey drive, hand-stripping and dental care, CHIC tests, upper airway syndrome, paroxysmal dyskinesia, hip and kneecap figures, and the UK median lifespan of 14 years.## 2026-12-16 — Kuvasz profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Kuvasz Club of America, the OFA and published studies.
- **Shedding:** 7/10 → 6/10 (AKC 3 of 5; the club describes two major shedding seasons). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- Energy 6/10 and child-friendly 6/10 kept (AKC 3 of 5 each).
- New: the Hungarian history, temperament and guarding, fencing, slow maturity and training, coat care, CHIC tests, and hip, elbow, thyroid and degenerative myelopathy figures. No UK median lifespan is available for this breed.## 2026-12-16 — Tibetan Mastiff profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Tibetan Mastiff Association, the OFA, published studies and McMillan et al. 2024.
- **Weight:** 90–150 → 70–150 pounds (AKC: females 70–120). **Lifespan:** 10–14 → 10–12 years (AKC; the UK median of 13.3 years rests on only 22 deaths).
- Energy 6/10, shedding 8/10 and child-friendly 5/10 kept (AKC 3, 4 and 3 of 5). Barking 7/10 kept above the AKC's 3 of 5 because the club says TMs bark, particularly at night.
- New: the Himalayan history, temperament with strangers, children and other dogs, exercise, training and recall, the annual coat blow, CHIC tests, hip and elbow figures, and the inherited neuropathy.## 2026-12-16 — Wirehaired Vizsla profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Wirehaired Vizsla Club of America, the OFA and published studies.
- **Energy:** 8/10 → 9/10 (AKC 5 of 5). **Shedding:** 4/10 → 6/10 (AKC 3 of 5).
- Barking 5/10 kept (AKC 3 of 5). Child-friendly 7/10 is below the AKC's 5 of 5; flagged for review.
- New: the Hungarian history, temperament, exercise, gentle training and separation anxiety, grooming, CHIC tests, hip, hyperuricosuria and cancer figures, and the club's vaccine-sensitivity note. No UK median lifespan is available for this breed.## 2026-12-16 — Treeing Walker Coonhound profile, checked against sources

- Rewritten from the AKC and UKC standards, the AKC breed page, the National Treeing Walker Coonhound Association and the OFA. The breed is not recognised by the Kennel Club or the FCI, and is not in McMillan et al. 2024.
- **Lifespan:** 12–14 → 12–13 years (AKC; the club gives 10–12). **Energy:** 8/10 → 9/10 (AKC 5 of 5). **Shedding:** 4/10 → 6/10 (AKC 3 of 5).
- Barking 8/10 kept above the AKC's 4 of 5: the breed is bred to bay, and the club warns about neighbours. Child-friendly 6/10 is below the AKC's 5 of 5 and the club's "very good with children"; flagged for review.
- New: the name and history, temperament, exercise and prey drive, training, grooming and ear care, CHIC tests and the conflicting weight and lifespan figures.## 2026-12-16 — Polish Lowland Sheepdog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Polski Owczarek Nizinny Club, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 6/10 → 4/10 (AKC 2 of 5; the Kennel Club says it sheds). **Barking:** 5/10 → 7/10 (AKC 4 of 5).
- Energy 7/10 kept: the AKC scores 3 of 5 but calls the PON high-energy and asks for an hour or two of exercise a day. Child-friendly 6/10 kept (AKC 3 of 5).
- New: the Hunnic and Polish history, temperament, exercise, training, coat care, CHIC tests, progressive retinal atrophy and hip figures, and a UK median lifespan of 13.2 years.## 2026-12-16 — Puli profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Puli Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 9/10 → 7/10. The AKC scores 3 of 5 but calls the Puli high-drive, with mental exercise as important as physical, so the score sits above a straight conversion. **Shedding:** 3/10 → 2/10 (AKC 1 of 5; the Kennel Club says it does not shed).
- Barking 6/10 kept (AKC 3 of 5; the club warns of the breed's tendency to bark). Child-friendly 7/10 kept: the AKC scores 3 of 5, but the club and the FCI standard describe a dog that loves children.
- New: the Magyar history, temperament, training, coat and cording, CHIC tests, hip, PRA and DM figures, and a UK median lifespan of 13.3 years.## 2026-12-16 — Welsh Springer Spaniel profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Welsh Springer Spaniel Club of America, the OFA, published studies and McMillan et al. 2024.
- No score or size changes: energy 8/10, shedding 6/10, barking 5/10 and child-friendly 8/10 already match the AKC's 4, 3, 3 and 5 of 5.
- New: the Iberian and Welsh history, temperament with children, strangers and other pets, exercise, training, grooming, CHIC tests, pectinate ligament dysplasia, hip and thyroid figures, and a UK median lifespan of 14 years.## 2026-12-16 — Nederlandse Kooikerhondje profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Nederlandse Kooikerhondje Club of the United States, the OFA and published studies.
- **Barking:** 5/10 → 4/10 (AKC 3 of 5, but the standard says "not noisy" and the club "not generally noisy").
- Energy 8/10 and shedding 6/10 kept (AKC 4 and 3 of 5). Child-friendly 7/10 is above the AKC's 3 of 5 ("with supervision"); flagged for review.
- New: the duck-decoy history and Walhalla revival, temperament, exercise, gentle training, grooming, CHIC tests, and patellar luxation, ENM, polymyositis and von Willebrand figures. No UK median lifespan is available for this breed.## 2026-12-16 — Spinone Italiano profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Spinone Club of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 23–27 → 23–27.5 inches (AKC standard). **Weight:** 61–86 → 64–86 pounds (Kennel Club standard). **Shedding:** 4/10 → 6/10 (AKC 3 of 5).
- Energy 6/10 and barking 3/10 kept (AKC 3 and 2 of 5). Child-friendly 8/10 is above the AKC's 3 of 5; flagged for review.
- New: the Piedmont history, temperament, low exercise needs, training, hand-stripping, CHIC tests, cerebellar ataxia, epilepsy, hip and elbow figures, and a UK median lifespan of 11.9 years.## 2026-12-16 — Neapolitan Mastiff profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the United States Neapolitan Mastiff Club, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 2/10 (AKC 1 of 5, only to alert).
- Energy 4/10 kept (AKC 2 of 5). Child-friendly 6/10 kept against the AKC's 3 of 5, though the AKC and the club both warn about small children; flagged for review.
- New: the ancient history and 1940s revival, temperament, joint-safe exercise and heat risk, training, drooling, CHIC tests, Breed Watch Category 3, hip, eyelid and cherry-eye figures, and a UK median lifespan of 9.3 years.## 2026-12-16 — Beauceron profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Beauceron Club, the OFA and published studies.
- **Height:** 24–28 → 24–27.5 inches (AKC standard maximum 27.5). **Energy:** 8/10 → 9/10 (AKC 5 of 5). **Shedding:** 6/10 → 8/10 (AKC 4 of 5; "it does shed. A lot.").
- Barking 5/10 kept (AKC 3 of 5). Child-friendly 6/10 kept, matching the AKC's 3 of 5.
- New: the French history and 1896 split from the Briard, owner fit, training, coat care, CHIC tests, hip and elbow figures, the Kennel Club's harlequin mating rule and the deafness variant. No UK median lifespan is available for this breed.## 2026-12-16 — Briard profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Briard Club of America, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 6/10 → 3/10. The AKC scores 1 of 5 and the club says a well-groomed Briard sheds very little, but the Kennel Club says the breed sheds, so the score sits above a straight conversion. **Barking:** 5/10 → 3/10 (AKC 1 of 5; the club says Briards are usually quiet in the house, but they are watchful guardians).
- Energy 7/10 kept above the AKC's 3 of 5 because the AKC's text describes a tireless breed that craves action. Child-friendly 7/10 is above the AKC's 3 of 5, but the club says Briards are especially devoted to their family's children; flagged for review.
- New: the French history, temperament with children and strangers, training, grooming, CHIC tests, night-blindness, hip and lymphoma figures, bloat, and a UK median lifespan of 12.6 years.## 2026-12-16 — Affenpinscher profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Affenpinscher Club of America, the OFA, published studies and McMillan et al. 2024.
- **Barking:** 7/10 → 5/10 (AKC 3 of 5; the standard calls the breed generally quiet).
- Energy 6/10 kept (AKC 3 of 5). Shedding 3/10 kept below the AKC's 3 of 5 because the AKC lists the breed as suited to allergy sufferers. Child-friendly 5/10 kept: the AKC scores 3 of 5 but says Affens are not good choices for homes with young children.
- New: the ratter history, temperament, training, coat care, CHIC tests, hip and airway figures, and a UK median lifespan of 9.3 years, well below the AKC's range.## 2026-12-16 — Black Russian Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Black Russian Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 6/10 → 8/10 (AKC 4 of 5). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- Child-friendly 6/10 kept, matching the AKC's 3 of 5.
- New: the Red Star Kennel history, temperament and owner fit, training, coat care, CHIC tests, hip, elbow, hyperuricosuria and JLPP figures, and a UK median lifespan of 10.9 years.## 2026-12-16 — Irish Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Irish Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 18–20 → 18–19 inches (AKC about 18; Kennel Club 19 for dogs). **Energy:** 8/10 → 7/10; the AKC scores 3 of 5 but its text describes abundant energy, so the score sits above a straight conversion. **Shedding:** 3/10 → 4/10 (AKC 2 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- Child-friendly 6/10 is below the AKC's 5 of 5; flagged for review.
- New: the Irish farm-dog history, temperament with dogs and strangers, fencing, coat stripping, hyperkeratosis and cystinuria, Breed Watch Category 2, and a UK median lifespan of 13.5 years.## 2026-12-16 — Tibetan Spaniel profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Tibetan Spaniel Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 5/10 → 6/10 (AKC 3 of 5). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 7/10 → 5/10 (AKC 3 of 5; the club says Tibbies do not bark unnecessarily).
- Child-friendly 6/10 is below the AKC's 5 of 5; flagged for review.
- New: the monastery history, the club's notes on children, other dogs, being alone and leads, grooming, CHIC tests, PRA, jaw-cyst and kneecap figures, and a UK median lifespan of 15.2 years.## 2026-12-16 — American Eskimo Dog profile, checked against sources

- Rewritten from the AKC standard and breed page, the American Eskimo Dog Club of America, the OFA, published studies and McMillan et al. 2024. The Kennel Club and FCI do not recognise the breed.
- **Barking:** 7/10 → 6/10. The AKC scores 3 of 5, but its standard calls the Eskie an excellent watchdog that barks at any stranger.
- Energy 8/10 kept (AKC 4 of 5). Shedding 7/10 kept above the AKC's 3 of 5 because the AKC's own text says Eskies shed almost constantly. Child-friendly 7/10 is below the AKC's 5 of 5; flagged for review.
- New: the German Spitz and circus history, the three sizes, temperament and training, grooming, CHIC tests, PRA, diabetes and hip figures, and lifespan data.## 2026-12-16 — Dogo Argentino profile, checked against sources

- Rewritten from the AKC and FCI standards, the AKC breed page, the Dogo Argentino Club of America, the OFA and published studies. The Kennel Club does not recognise the breed, and it is banned in the UK.
- **Height:** 24–27 → 24–26.5 inches (AKC standard). **Lifespan:** 10–15 → 9–15 years (AKC). **Energy:** 8/10 → 9/10 (AKC 5 of 5). **Shedding:** 5/10 → 8/10 (AKC 4 of 5).
- Barking 5/10 and child-friendly 6/10 kept, matching the AKC's 3 of 5.
- New: the Argentine history, the UK ban, temperament and owner fit, deafness, hip and mast-cell-tumour figures, and CHIC tests.## 2026-12-16 — Saluki profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Saluki Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 7/10 → 8/10 (AKC 4 of 5). **Barking:** 3/10 → 5/10 (AKC 3 of 5).
- Shedding 4/10 and child-friendly 6/10 kept, matching the AKC's 2 and 3 of 5.
- New: the ancient history and unchanged standard, the club's notes on strangers, small pets, fencing and being alone, grooming, CHIC tests, thyroid and anaesthesia notes, and a UK median lifespan of 13.3 years.## 2026-12-16 — Boerboel profile, checked against sources

- Rewritten from the AKC standard and breed page, the American Boerboel Club, the OFA and published studies. The Kennel Club and FCI do not recognise the breed.
- **Weight:** 110–200 → 150–200 pounds (AKC breed page; the standard gives no weight). **Shedding:** 4/10 → 6/10 (AKC 3 of 5).
- Energy 6/10 and barking 5/10 kept, matching the AKC's 3 of 5. Child-friendly 6/10 kept: the AKC scores 4 of 5, but the club warns it may be too much dog for a young family.
- New: the South African history, temperament with dogs and strangers, training, coat care, hip, elbow, knee and lymphoma figures.## 2026-12-16 — Bearded Collie profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Bearded Collie Club of America, the OFA, published studies and McMillan et al. 2024.
- **Barking:** 5/10 → 7/10. The AKC scores 5 of 5 ("very vocal"), but the breed club says Beardies are not yappy or continuous barkers, so the score sits below a straight conversion.
- Energy 8/10 and shedding 6/10 kept, matching the AKC's 4 and 3 of 5. Child-friendly 7/10 is below the AKC's 5 of 5; flagged for review.
- New: the Scottish history, the club's notes on children, herding and being alone, grooming, CHIC tests, autoimmune, Addison's and hip figures, and a UK median lifespan of 13.9 years.## 2026-12-16 — Pointer profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Pointer Club, the OFA and published studies.
- **Energy:** 9/10 → 8/10 (AKC 4 of 5). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 4/10 → 5/10 (AKC 3 of 5).
- Child-friendly 7/10 is above the AKC's 3 of 5; flagged for review.
- New: the English history, the club's notes on children, other animals, exercise and being alone, coat care, CHIC tests, hip and thyroid figures, and bloat.## 2026-12-16 — Wire Fox Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Wire Fox Terrier Association, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 9/10 → 8/10 (AKC 4 of 5).
- Shedding 4/10 and barking 7/10 kept, matching the AKC's 2 and 4 of 5. Child-friendly 6/10 is below the AKC's 5 of 5; flagged for review.
- New: the foxhunting history, temperament and training notes, coat care, CHIC tests, skin, glaucoma and Van den Ende-Gupta figures, and a UK median lifespan of 13.5 years.## 2026-12-16 — Parson Russell Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Parson Russell Terrier Association of America, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 5/10 → 4/10 (AKC 2 of 5; the club says both coats shed year-round but not excessively). **Barking:** 7/10 → 5/10 (AKC 3 of 5).
- Energy 9/10 and child-friendly 6/10 kept, matching the AKC's 5 and 3 of 5.
- New: the Sporting Parson history and name change, the club's notes on children and other dogs, coat care, CHIC and DNA tests, lens-luxation, ataxia and deafness figures, and a UK median lifespan of 13.8 years.## 2026-12-16 — Spanish Water Dog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Spanish Water Dog Club of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 16–20 → 15.75–19.75 inches (AKC standard). **Energy:** 9/10 → 8/10 (AKC 4 of 5). **Shedding:** 3/10 → 2/10 (AKC 1 of 5; the club calls the coat non-shedding). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- Child-friendly 7/10 kept, matching the AKC's 4 of 5.
- New: the Iberian history, the club's notes on children, strangers and first-time owners, coat care, CHIC tests, hip, thyroid, PRA and anaesthetic-risk figures, and a UK median lifespan of 13.7 years.## 2026-12-16 — Silky Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Silky Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 12–15 → 13–15 years (AKC).
- Energy 6/10, barking 7/10 and child-friendly 6/10 kept, matching the AKC's 3, 4 and 3 of 5. Shedding 3/10 kept, though the AKC scores 2 of 5 (4/10), because the club says Silkys do not shed seasonally.
- New: the Australian history, the club's notes on children, fences and barking, grooming, CHIC tests, cataract, liver-shunt and kneecap figures, and a UK median lifespan of 13.3 years.## 2026-12-16 — Tibetan Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Tibetan Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 6/10 → 7/10 (AKC 4 of 5; the AKC says individual drive varies and the Kennel Club suggests up to an hour a day).
- Shedding 4/10 kept, though the AKC scores 3 of 5, because the Kennel Club says the breed does not shed. Barking 6/10 kept (AKC 3 of 5, watchdog 4; the club warns of nuisance barking).
- Child-friendly 7/10 kept, though the AKC scores 3 of 5. Flagged for review.
- New: the history and name, the club's notes on children, separation anxiety and strangers, coat care, CHIC tests, NCL, thyroid, lens-luxation and hip figures, and a UK median lifespan of 13.8 years.## 2026-12-16 — Xoloitzcuintli profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Xoloitzcuintli Club of America, the OFA and published studies.
- **Size:** height 18–23 → 10–23 inches and weight 30–55 → 10–55 pounds, to cover all three AKC sizes rather than only the standard.
- **Energy:** 5/10 → 7/10 (AKC 4 of 5; the AKC says Xolos are tranquil at home but young dogs need substantial exercise).
- Barking 3/10 kept, though the AKC scores 3 of 5, because the AKC calls Xolos judicious barkers and the FCI calls the breed silent. Shedding 1/10 and child-friendly 6/10 kept.
- New: the Aztec history, the three sizes and two varieties, the club's notes on strangers, puppies and allergies, skin care, CHIC tests and OFA results. The breed is not in the UK lifespan study.## 2026-12-16 — Brussels Griffon profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Brussels Griffon Association, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 7/10 (AKC 4 of 5; the club says Griffons do bark).
- Shedding 3/10 kept, though the AKC scores 3 of 5, because the AKC says rough coats do not shed and smooth coats shed only briefly in spring and autumn. Child-friendly 6/10 kept (AKC 3 of 5).
- New: the Brussels stable-dog history, the two coats, the AKC's notes on children and loneliness, CHIC and breathing tests, Breed Watch Category 2, Chiari-like malformation, syringomyelia, breathing, hip and kneecap figures, and a UK median lifespan of 13.3 years.## 2026-12-16 — Borzoi profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Borzoi Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 6/10 → 7/10. The AKC scores 4 of 5 and asks for daily long walks or running; the Kennel Club suggests up to an hour a day, so the score sits just below the AKC conversion.
- Shedding 6/10, barking 3/10 and child-friendly 6/10 kept, matching the AKC's 3, 2 and 3 of 5.
- New: the Romanov hunting history and the 1936 name change, the club's notes on children and cats, anaesthetic sensitivity, CHIC tests, Breed Watch Category 2, heart, thyroid and DM figures, and a UK median lifespan of 12 years.## 2026-12-16 — Rat Terrier profile, checked against sources

- Rewritten from the AKC standard and breed page, the Rat Terrier Club of America, the OFA and published studies. The Kennel Club and FCI do not recognise the breed.
- **Shedding:** 4/10 → 5/10 (AKC 3 of 5; the club says they shed less than many breeds). **Barking:** 7/10 → 5/10 (AKC 3 of 5).
- Energy 8/10 kept (AKC 4 of 5). Child-friendly 7/10 kept, though the AKC scores 5 of 5.
- New: the farm-ratter history, the two sizes, the AKC's notes on children, other dogs and prey drive, health screening, lens-luxation, kneecap, hip and brain-tumour figures. The breed is not in the UK lifespan study.## 2026-12-16 — Greater Swiss Mountain Dog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Greater Swiss Mountain Dog Club of America, the OFA and published studies.
- **Height:** maximum 28 → 28.5 inches (AKC standard). **Shedding:** 5/10 → 6/10 (AKC 3 of 5; the club says the undercoat sheds all year). **Barking:** 5/10 → 6/10 (AKC 3 of 5, but the club says Swissies bark at just about anything).
- Energy 6/10 kept, though the AKC scores 4 of 5, because its text says moderate exercise suffices. Child-friendly 7/10 kept (AKC 5 of 5; the club warns against leaving any large dog alone with young children).
- New: the Alpine history, the club's notes on other dogs, first-time owners and barking, CHIC tests, bloat, lick fits, epilepsy, joint and platelet-disorder figures. The breed is not in the UK lifespan study.## 2026-12-16 — Chinese Crested profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Chinese Crested Club, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 5/10 → 6/10 (AKC 3 of 5; the club calls the activity level medium to high).
- Shedding 2/10 and barking 5/10 kept, matching the AKC's 1 and 3 of 5.
- Child-friendly 7/10 kept, though the AKC scores 3 of 5 and the Kennel Club flags nervous temperament. Flagged for review.
- New: the ship-dog history, the two varieties, skin and sun care, Breed Watch Category 2, CHIC tests, lens-luxation and heart figures, and a UK median lifespan of 13.4 years.## 2026-12-16 — Bouvier des Flandres profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Bouvier des Flandres Club, the Bouvier Health Foundation, the OFA, published studies and McMillan et al. 2024.
- **Height:** 23–27 → 23.5–27.5 inches (AKC standard). **Energy:** 6/10 → 8/10 (AKC 4 of 5; the AKC says Bouviers suit owners who hike, jog or cycle).
- Shedding 5/10 kept, though the AKC scores 3 of 5, because the Kennel Club says the breed does not shed. Barking 5/10 kept (AKC 3 of 5).
- Child-friendly 7/10 kept, though the AKC scores 3 of 5; the club says Bouviers love children but do not understand their size. Flagged for review.
- New: the Flanders and wartime history, the club's notes on children, prey drive and grooming, health screening, cancer, glaucoma, hip and elbow figures, and a UK median lifespan of 11.3 years.## 2026-12-16 — Coton de Tulear profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the United States of America Coton de Tulear Club, the OFA, published studies and McMillan et al. 2024.
- **Barking:** 6/10 → 3/10. The AKC scores 1 of 5, but the club calls the Coton an excellent alarm dog, so the score sits slightly above the AKC conversion.
- Energy 5/10 kept, though the AKC scores 3 of 5, because the AKC says it needs only moderate exercise and the Kennel Club suggests up to 30 minutes a day. Shedding 2/10 kept (AKC 2 of 5; the Kennel Club says it does not shed). Child-friendly 8/10 kept.
- New: the Madagascar history, the club's notes on sociability and vocalising, grooming and allergy details, CHIC tests, neonatal ataxia, kneecap, hip and disc figures, and a UK median lifespan of 14.2 years.## 2026-12-16 — Dogue de Bordeaux profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Dogue de Bordeaux Society of America, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 6/10 → 7/10. The AKC scores 4 of 5 and says the coat sheds year-round, but the club says brushing keeps it to a minimum.
- Energy 4/10 kept, though the AKC scores 3 of 5: the club asks for only two 10–20-minute walks a day and the AKC limits puppies to low-impact exercise. Barking 3/10 kept, though the AKC scores 3 of 5: the club says the breed does not bark without a reason or to excess. Child-friendly 6/10 kept.
- New: the Roman and French history, the club's warnings on children and other dogs, Breed Watch Category 3, health screening, and lifespan, heart, hip, elbow and cancer figures.## 2026-12-16 — Wirehaired Pointing Griffon profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Wirehaired Pointing Griffon Association, the club health statement and the OFA. The breed is not in McMillan et al. 2024.
- **Weight:** minimum 50 → 35 pounds (AKC gives 35–50 for females). **Energy:** 8/10 → 9/10 (AKC 5 of 5).
- Shedding 4/10 kept, though the AKC scores 3 of 5, because the AKC's own text calls the coat minimally shedding. Barking 5/10 and child-friendly 7/10 kept.
- New: the Korthals history, the club's notes on family life and grooming, health tests, and hip, elbow and thyroid figures.## 2026-12-16 — West Highland White Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the West Highland White Terrier Club of America (its live site blocked automated reading, so archived copies were used), the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 12–16 → 13–15 years (AKC). **Energy:** 7/10 → 8/10 (AKC 4 of 5; the club says Westies are not laid back). **Shedding:** 3/10 → 4/10 (AKC 3 of 5, but the club says they shed only a little). Barking 8/10 kept (AKC 5 of 5).
- Child-friendly 6/10 kept: the AKC scores 5 of 5, but the club warns against busy homes full of children.
- New: the Poltalloch history, CHIC tests including the CMO DNA test, Breed Watch Category 2, allergy, lung-fibrosis, liver-copper, dry-eye and hip figures, and a UK median lifespan of 13.4 years.## 2026-12-16 — Miniature American Shepherd profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Miniature American Shepherd Club of the USA's health statement, the OFA and published studies. The breed is not in McMillan et al. 2024.
- **Lifespan:** 12–15 → 12–13 years (AKC). **Barking:** 6/10 → 5/10 (AKC 3 of 5). Shedding 6/10 kept (AKC 3 of 5).
- Energy 8/10 kept, though the AKC scores 5 of 5, because the AKC says the breed needs only a moderate amount of exercise. Child-friendly 7/10 kept.
- New: the rodeo history, recognition dates, required DNA tests including NAD, MDR1, hip, eye and merle-deafness figures.## 2026-12-16 — Italian Greyhound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Italian Greyhound Club of America, the OFA, published studies and McMillan et al. 2024.
- **Weight:** maximum 15 → 14 pounds (AKC). **Lifespan:** 12–15 → 13–15 years (AKC health notes). **Barking:** 4/10 → 5/10 (AKC 3 of 5).
- **Shedding:** 3/10 → 4/10. The AKC scores 3 of 5, but the Kennel Club says the breed does not shed, so the score sits between them.
- Energy 6/10 and child-friendly 6/10 kept; they match the AKC scores.
- New: the Roman and Renaissance history, the club's warnings on children, traffic and house training, health tests, enamel hypoplasia, autoimmune and PRA figures, and a UK median lifespan of 14 years.## 2026-12-16 — German Wirehaired Pointer profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the German Wirehaired Pointer Club of America's flier (the club site blocked automated reading), the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 12–14 → 14–16 years (AKC; the club says many reach 14–16). The UK median of 13 years is also given. Energy 9/10, shedding 4/10, barking 5/10 and child-friendly 6/10 kept; they already match the AKC scores.
- New: the Deutsch-Drahthaar history, the club's notes on companionship, children and prey drive, CHIC and Kennel Club tests, von Willebrand, thyroid and hip figures.## 2026-12-16 — Whippet profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page and article, the American Whippet Club, the OFA, published studies and McMillan et al. 2024.
- **Height:** minimum 18 → 19 inches (AKC standard). **Shedding:** 3/10 → 4/10 (AKC 2 of 5). Barking 2/10 kept (AKC 1 of 5).
- Energy 7/10 kept, though the AKC scores 4 of 5, because the AKC says Whippets are calm in the house and the Kennel Club suggests up to an hour a day.
- New: the miners' history, the club's notes on gentle handling and separation anxiety, CHIC tests, heart-murmur and neck-disc figures, and a UK median lifespan of 13.4 years.## 2026-12-16 — Weimaraner profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Weimaraner Club of America, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 5/10 → 6/10 (AKC 3 of 5). Energy 9/10 (AKC 5 of 5) and barking 5/10 (AKC 3 of 5) kept.
- New: the Weimar history, the club's warnings on training and separation anxiety, CHIC tests, bloat, vaccine-reaction, skin-tumour and hip figures, and a UK median lifespan of 12.8 years.## 2026-12-16 — Vizsla profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Vizsla Club of America, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 4/10 → 5/10 (AKC 3 of 5). Energy 9/10 kept (AKC 5 of 5).
- Child-friendly 8/10 kept, though the breed club says ideally nobody in the family is under 12; flagged for review.
- New: the Magyar history, the club's warnings on time alone and first-time owners, health screening, cancer, epilepsy, polymyositis and hip figures, and a UK median lifespan of 13.5 years.## 2026-12-16 — Standard Schnauzer profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Standard Schnauzer Club of America's flier (the club site blocked automated reading), the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 3/10 → 2/10 (AKC 1 of 5, "no shedding"; the Kennel Club says it sheds). **Barking:** 6/10 → 5/10 (AKC 3 of 5; FCI "not noisy"). Energy 7/10 kept (AKC 3 of 5, but the AKC calls the breed "energetic").
- Child-friendly 6/10 kept, though the AKC scores 5 of 5 and the club and FCI describe the breed as very good with children; flagged for review.
- New: the Bavarian farm-dog history, CHIC tests, the inherited DCM figures, toe-cancer and hip figures, and a UK median lifespan of 13 years.## 2026-12-16 — Staffordshire Bull Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Staffordshire Bull Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 12–14 → 12–15 years (AKC). **Energy:** 8/10 → 9/10 (AKC 5 of 5). Shedding 4/10 kept (AKC 3 of 5, but the club says shedding is minimal compared with fur-coated breeds). Barking 5/10 kept (AKC 3 of 5).
- New: the breed's history, the club's warnings about other dogs, heat and harsh training, Breed Watch Category 2, CHIC tests, skin, elbow and hip figures, and UK lifespan figures.## 2026-12-16 — Soft Coated Wheaten Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Soft Coated Wheaten Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 3/10 → 2/10 (AKC 1 of 5; the club and Kennel Club say the coat does not shed). **Barking:** 6/10 → 5/10 (AKC 3 of 5). Energy 8/10 kept (AKC 4 of 5).
- New: the Irish farm-terrier history, the club's notes on children, jumping, noise and apartments, CHIC tests, PLN, PLE, Addison's and hip figures, and a UK median lifespan of 13.7 years.## 2026-12-16 — Shetland Sheepdog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Shetland Sheepdog Association, the OFA, published studies and McMillan et al. 2024.
- No score or size changes: energy 8/10 (AKC 4 of 5) and barking 8/10 (AKC 5 of 5) match the AKC; shedding 7/10 kept (AKC 3 of 5, but the AKC also says the coat "sheds considerably").
- New: the Shetland Islands history, the club's caution about very young children, CHIC and DNA tests, collie eye anomaly, MDR1, thyroid and hip figures, and a UK median lifespan of 13.4 years.## 2026-12-16 — Scottish Terrier profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Scottish Terrier Club of America, the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 12–15 → 12–14 years (AKC 12; club "around 12, with many reaching 14"). **Barking:** 4/10 → 7/10 (AKC 4 of 5; club "usually bark" at perceived threats). Shedding 3/10 kept (AKC 2 of 5; the club says Scotties do not shed). Energy 6/10 kept (AKC 3 of 5).
- New: the Highland history, the club's notes on children, other dogs and time alone, the CHIC tests, bladder-cancer, vWD and ataxia figures, and a UK median lifespan of 12.7 years.## 2026-12-16 — Scottish Deerhound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Scottish Deerhound Club of America, the OFA, published studies and McMillan et al. 2024.
- **Barking:** 3/10 → 2/10 (AKC 1 of 5; club "terrible watchdogs"). Shedding 4/10 kept (AKC 3 of 5, but the club says they "don't shed very much"). Energy 6/10 kept (AKC 3 of 5).
- Child-friendly 7/10 kept: the AKC scores 3 of 5, but the club says Deerhounds are very patient with children; flagged for review.
- New: the Highland history, the club's notes on children, pets, exercise and company, CHIC tests, bone-cancer, heart and stone figures, and UK and club lifespan figures.## 2026-12-16 — Schipperke profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Schipperke Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 8/10 → 7/10 (AKC 3 of 5, but the AKC also calls Schipperkes "very active, energetic, and busy"). **Barking:** 8/10 → 7/10 (AKC 4 of 5). Shedding 6/10 kept (AKC 3 of 5).
- New: the barge-dog history, the club's notes on children, barking and bolting, CHIC and DNA tests, MPS IIIB figures, and a UK median lifespan of 14.2 years (small sample).## 2026-12-16 — Samoyed profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Samoyed Club of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 19–23 in → 19–23.5 in (AKC standard). **Barking:** 6/10 → 8/10 (AKC 5 of 5, "very vocal"). **Shedding:** 9/10 → 8/10 (AKC 3 of 5, but the AKC also says Samoyeds "shed quite a bit all the time"). Energy 8/10 kept (AKC 4 of 5).
- New: the breed's Siberian history, the club's advice on children, barking and roaming, CHIC tests, diabetes, kidney, glaucoma and hip figures, and a UK median lifespan of 13.1 years.## 2026-12-16 — Saint Bernard profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Saint Bernard Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 4/10 → 5/10 (AKC 3 of 5, but "only requires a moderate amount of exercise", one long walk or half-hour play a day). **Barking:** 3/10 → 2/10 (AKC 1 of 5). **Shedding:** 8/10 kept (AKC 3 of 5, but the breed club says "they shed a lot").
- New: the hospice history, the club's notes on children, drool and shedding, Breed Watch Category 3, bloat, hip, bone-cancer and ectropion figures, and a UK median lifespan of 9.3 years.## 2026-12-16 — Rhodesian Ridgeback profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Rhodesian Ridgeback Club of the United States, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 8/10 → 7/10 (AKC 3 of 5 and "moderate amount of exercise", but the Kennel Club says more than 2 hours a day and the breed loves to run). **Barking:** 5/10 → 3/10 (AKC 2 of 5; club "generally quiet in the house"). **Shedding:** 4/10 kept (AKC 3 of 5, but the AKC says "does shed somewhat" and the club "don't shed much").
- Child-friendly 6/10 kept: the AKC scores 5 of 5, but the club cautions against puppies with toddlers.
- New: the breed's history, dermoid sinus, cancer and DNA-test figures, CHIC tests and a UK median lifespan of 12 years.## 2026-12-16 — Portuguese Water Dog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Portuguese Water Dog Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 8/10 → 9/10 (AKC 5 of 5, "vigorous exercise every day"). Shedding 3/10 kept (AKC 2 of 5; the Kennel Club says it does not shed and the breed club "very little"). Barking 5/10 kept (AKC 3 of 5).
- New: the fishing history, the club's caution that "hypoallergenic" does not mean non-allergenic, CHIC and DNA tests, Addison's and hip figures, and a UK median lifespan of 13 years (small sample).## 2026-12-16 — Pekingese profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Pekingese Club of America, published studies and McMillan et al. 2024.
- **Barking:** 6/10 → 2/10 (AKC 1 of 5, "only to alert"). **Energy:** 3/10 → 4/10 (AKC 3 of 5, but it calls Pekes "fairly sedate most of the time" with "only modest exercise requirements"). Shedding 6/10 kept (AKC 3 of 5).
- New: Breed Watch Category 3 and the Kennel Club's breathing test, BOAS, disc and caesarean figures, and a UK median lifespan of 13.3 years.## 2026-12-16 — Papillon profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Papillon Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 6/10 → 8/10 (AKC 4 of 5). **Barking:** 6/10 → 8/10 (AKC 5 of 5; the breed club says many "bark excessively at nearby noises"). **Shedding:** 4/10 → 5/10 (AKC 3 of 5, but a single coat with "no big seasonal shed").
- New: the breed club's view on children and being alone, CHIC tests, kneecap, eye, brain-inflammation, PRA and NAD figures, and a UK median lifespan of 14.5 years.## 2026-12-16 — Old English Sheepdog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Old English Sheepdog Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 7/10 → 6/10 (AKC 3 of 5; the Kennel Club suggests more than two hours a day). **Barking:** 6/10 → 5/10 (AKC 3 of 5). Shedding 7/10 kept (AKC 3 of 5, but the breed club warns of "dog hair on my clothes and furniture" and 3–4 hours of grooming a week).
- New: the breed's droving history, the club's advice on company and training, CHIC tests, hip, PCD and immune-disease figures, and a UK median lifespan of 12.1 years.## 2026-12-16 — Norwegian Elkhound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Norwegian Elkhound Association of America, the OFA, published studies and McMillan et al. 2024.
- **Barking:** 8/10 → 7/10 (AKC 4 of 5). Energy 8/10 kept (AKC 4 of 5). Shedding 7/10 kept (AKC 3 of 5, but the breed club says the undercoat "sheds profusely twice a year").
- New: the breed's Viking history, the club's exercise and training advice, CHIC tests, hip, glaucoma, chondrodysplasia and kidney figures, and a UK median lifespan of 12.9 years.## 2026-12-16 — Nova Scotia Duck Tolling Retriever profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Nova Scotia Duck Tolling Retriever Club (USA), the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 10–14 → 12–14 years (AKC; UK median 13.2). **Energy:** 8/10 → 9/10 (AKC 5 of 5). **Barking:** 5/10 → 4/10 (AKC 2 of 5; "generally quiet dogs").
- New: the breed's tolling history, the club's advice on boredom and other pets, CHIC and DNA tests, Addison's, immune-disease and hip figures, and a UK median lifespan of 13.2 years.## 2026-12-16 — Lhasa Apso profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Lhasa Apso Club (archived FAQ), published studies and McMillan et al. 2024.
- **Shedding:** 3/10 → 2/10 (AKC 1 of 5). **Barking:** 7/10 → 5/10 (AKC 3 of 5; the breed club says Lhasas bark "only when there is a legitimate reason"). Energy 5/10 kept (AKC 3 of 5; "adept at self-exercise").
- New: the breed's Tibetan history, the club's advice on children and being alone, dry eye, cherry eye and kneecap figures, and a UK median lifespan of 14 years.## 2026-12-16 — Leonberger profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Leonberger Club of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 25–31 in → 25.5–31.5 in (AKC standard). **Shedding:** 9/10 → 8/10 (AKC 4 of 5, "shed a lot"). Energy 6/10 and barking 5/10 kept (AKC 3 of 5 each).
- New: the breed club's required tests, nerve disease, bone cancer and OFA figures, and lifespan data showing a median of 10 years in the UK and 7.7 years in a 2004 survey.## 2026-12-16 — Newfoundland profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Newfoundland Club of America, the OFA, published studies and McMillan et al. 2024.
- **Barking:** 3/10 → 2/10 (AKC 1 of 5, "only to alert"). Energy 5/10 kept (AKC 3 of 5; "at least a half-hour of moderate exercise daily"). Shedding 8/10 kept (AKC 3 of 5, but the breed club says Newfs "shed. A lot.").
- New: the breed club's advice on drool, heat and puppy exercise, hip, elbow, cystinuria and heart figures, and a UK median lifespan of 11 years.## 2026-12-16 — Miniature Pinscher profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Miniature Pinscher Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 8/10 → 9/10 (AKC 5 of 5; the Kennel Club suggests up to 30 minutes a day). **Shedding:** 3/10 → 6/10 (AKC 3 of 5). **Barking:** 7/10 → 8/10 (AKC 5 of 5).
- New: the breed's history and the Doberman myth, the breed club's view on children and beginners, OFA and MPS VI figures, and a UK median lifespan of 13.7 years.## 2026-12-16 — Maltese profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Maltese Association, the OFA, published studies and McMillan et al. 2024.
- **Barking:** 6/10 → 5/10 (AKC 3 of 5). Energy 5/10 kept (AKC 3 of 5, but it says Maltese "require only occasional exercise"; Kennel Club up to 30 minutes a day).
- New: liver shunt, MVD, brain inflammation and kneecap findings, and a UK median lifespan of 13.1 years.## 2026-12-16 — Japanese Chin profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Japanese Chin Club of America's health recommendation, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 4/10 → 5/10 (AKC 3 of 5; the Kennel Club suggests up to 30 minutes a day). **Shedding:** 5/10 → 6/10 (AKC 3 of 5).
- New: BOAS and upper-airway studies, GM2 gangliosidosis and kneecap figures, and a UK median lifespan of 12.5 years.## 2026-12-16 — Keeshond profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Keeshond Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 6/10 → 7/10 (AKC 4 of 5; the Kennel Club suggests up to an hour a day). **Shedding:** 8/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 7/10 (AKC 4 of 5; "always ready to raise the alarm").
- New: the breed's barge-dog history, primary hyperparathyroidism research, OFA figures and a UK median lifespan of 12.3 years.## 2026-12-16 — Irish Wolfhound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Irish Wolfhound Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 3/10 → 2/10 (AKC 1 of 5, "only to alert").
- New: puppy exercise guidance, heart disease, liver shunt and lifespan studies, and a UK median lifespan of 9.9 years.## 2026-12-16 — Irish Setter profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Irish Setter Club of America, the OFA, published studies and McMillan et al. 2024.
- **Coat length:** long → medium (AKC and Kennel Club). **Energy:** 9/10 → 10/10 (AKC 5 of 5).
- New: the breed club's guidance on slow maturity and roaming, bloat, thyroid, hip and CLAD figures, and a UK median lifespan of 12.9 years.## 2026-12-16 — Greyhound profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Greyhound Club of America, the OFA, published studies and McMillan et al. 2024.
- **Energy:** 6/10 → 7/10 (AKC 4 of 5, but it says Greyhounds are "perfectly happy to lounge around the house all day"; Kennel Club up to an hour a day). **Shedding:** 3/10 → 4/10 (AKC 2 of 5). **Barking:** 2/10 → 5/10 (AKC 3 of 5; the breed club says they can be "quite barky" at the fence).
- New: show and racing populations, osteosarcoma, dental and anaesthesia findings, and UK median lifespans of 11.4 and 11.5 years.## 2026-12-16 — Great Pyrenees profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Great Pyrenees Club of America, the OFA, published studies and McMillan et al. 2024.
- **Weight:** 85–160 → 85–140 lb (breed club). Energy 5/10 kept (AKC 3 of 5, but "not a highly active breed"; Kennel Club up to an hour a day). Shedding 8/10 kept (AKC 3 of 5, but it says Pyrs shed "with great enthusiasm"). Barking 6/10 kept (AKC 3 of 5, but the breed club calls Pyrs barkers, especially at night).
- New: the breed club's guidance on fencing, barking and training, Addison's and kneecap studies, OFA figures and a UK median lifespan of 10.9 years.## 2026-12-16 — Gordon Setter profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Gordon Setter Club of America, the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 10–12 → 12–13 years (AKC). **Coat length:** long → medium (AKC and Kennel Club). **Energy:** 8/10 → 10/10 (AKC 5 of 5).
- New: bloat, PRA, hip, thyroid and claw-disease figures, and a UK median lifespan of 12.4 years.## 2026-12-16 — Giant Schnauzer profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Giant Schnauzer Club of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 23–28 → 23.5–27.5 in. **Weight:** 55–105 → 55–95 lb. **Lifespan:** 12–15 → 10–13 years (all AKC). **Energy:** 8/10 → 10/10 (AKC 5 of 5). **Shedding:** 3/10 → 4/10 (AKC 2 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- New: the breed club's view on shedding and allergies, thyroid, hip and toe-cancer figures, and a UK median lifespan of 12.1 years.## 2026-12-16 — Flat-Coated Retriever profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Flat-Coated Retriever Society of America, the OFA, published studies and McMillan et al. 2024.
- **Height:** 22–24 → 22–24.5 in (AKC). **Energy:** 8/10 → 10/10 (AKC 5 of 5). **Barking:** 4/10 → 5/10 (AKC 3 of 5).
- New: cancer figures from UK and Dutch studies, eye and kneecap screening results, and a UK median lifespan of 11.7 years.## 2026-12-16 — German Pinscher profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the German Pinscher Club of America, the OFA and published studies.
- **Energy:** 8/10 → 9/10 (AKC 5 of 5, "high-energy"; the Kennel Club suggests up to an hour a day). **Shedding:** 4/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5; the standard says "not an excessive barker").
- New: the breed's rat-catching history, the breed club's required tests, the German cataract study and OFA figures.## 2026-12-16 — Dalmatian profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Dalmatian Club of America, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 7/10 → 8/10 (AKC 4 of 5).
- New: the coach-dog history, deafness figures from US and UK studies, the SLC2A9 urate-stone gene and low uric acid Dalmatians, and a UK median lifespan of 13.2 years.## 2026-12-16 — English Toy Spaniel profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the English Toy Spaniel Club of America, the OFA and published studies.
- **Height:** 9–11 → 9–10 in (AKC). **Coat length:** long → medium (AKC and Kennel Club). **Energy:** 3/10 → 5/10 (AKC 3 of 5, "moderately active"; the Kennel Club suggests up to 30 minutes a day). **Shedding:** 5/10 → 6/10 (AKC 3 of 5).
- New: the four colours, the King Charles Spaniel name, the breed club's health tests, OFA figures and a 2026 BOAS study.## 2026-12-16 — English Springer Spaniel profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the English Springer Spaniel Field Trial Association, the OFA, published studies and McMillan et al. 2024.
- **Shedding:** 7/10 → 6/10 (AKC 3 of 5).
- New: the field and show lines, the breed club's required tests, the 2005 aggression survey, OFA hip and elbow figures, and a UK median lifespan of 13.5 years.## 2026-12-16 — Finnish Spitz profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Finnish Spitz Club of America, the OFA and published studies.
- **Height:** 15–20 → 15.5–20 in (AKC). **Lifespan:** 12–15 → 13–15 years (AKC and breed club). **Shedding:** 7/10 → 6/10 (AKC 3 of 5).
- New: the barking history, the breed club's health statement, and the Finnish epilepsy study.## 2026-12-16 — English Setter profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the English Setter Association of America, the OFA, published studies and McMillan et al. 2024.
- **Lifespan:** 10–12 → 12–14 years (AKC 12; ESAA about 12, some to 14 or 15; UK median 13.1). **Energy:** 8/10 → 7/10 (AKC 3 of 5, but it asks for a daily vigorous run and the Kennel Club for more than two hours). **Barking:** 4/10 → 5/10 (AKC 3 of 5).
- New: the belton colours, the breed club's four required health tests, deafness and thyroid figures, and the CLN8 finding.## 2026-12-16 — Cocker Spaniel profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the American Spaniel Club, the OFA, studies of glaucoma, cataract and ear disease, and McMillan et al. 2024.
- **Height:** 14–15 → 13.5–15.5 in (AKC). **Coat length:** medium → long (AKC). **Energy:** 7/10 → 8/10 (AKC 4 of 5). **Shedding:** 5/10 → 6/10 (AKC 3 of 5).
- New: the 1946 split from the English Cocker, the three colour varieties, glaucoma and ear-disease figures, and a UK median lifespan of 13.3 years.## 2026-12-16 — Brittany profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Brittany Club, the OFA, published studies and McMillan et al. 2024.
- **Height:** 17–21 → 17.5–20.5 in (AKC standard). **Coat length:** medium → short (AKC). **Energy:** 9/10 → 10/10 (AKC 5 of 5).
- New: the 1982 name change, the US and UK colour differences, the OFA hip figure, and a UK median lifespan of 11.1 years.## 2026-12-16 — Belgian Tervuren profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the American Belgian Tervuren Club, the OFA, studies of epilepsy, gastric cancer and keratitis, and McMillan et al. 2024.
- **Energy:** 9/10 → 8/10 (AKC 4 of 5). **Shedding:** 7/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- New: the Corbeel history, the breed club's candid advice on strangers, hair and space, epilepsy and gastric cancer figures, and a UK median lifespan of 13.8 years.## 2026-12-16 — Belgian Sheepdog profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page and history, the Belgian Sheepdog Club of America, the OFA, and studies of epilepsy and gastric cancer.
- **Coat length:** long → medium (AKC). **Energy:** 9/10 → 8/10 (AKC 4 of 5). **Shedding:** 7/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- New: Professor Reul's 1891 survey, the 1959 AKC split, and epilepsy and gastric cancer figures for the Groenendael.## 2026-12-16 — Curly-Coated Retriever profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Curly-Coated Retriever Club of America, the OFA, studies of glycogen storage disease and hair loss, and McMillan et al. 2024.
- **Life expectancy:** 10–14 → 10–12 years (AKC); the page also gives the UK median of 12.2 years.
- New: the breed's origins, the AKC's grooming advice (no brushing), the club's health priorities, and carrier and hip figures from the OFA.## 2026-12-16 — Bedlington Terrier profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Bedlington Terrier Club of America, the OFA, copper toxicosis studies and McMillan et al. 2024.
- **Height:** up to 17 → 17.5 in (AKC). **Life expectancy:** 12–16 → 11–16 years (AKC and breed club). **Energy:** 6/10 → 8/10 (AKC 4 of 5). **Shedding:** 3/10 → 2/10 (AKC 1 of 5).
- New: the Northumberland mining history, copper toxicosis genetics and carrier rates, and a UK median lifespan of 13.7 years.## 2026-12-16 — Anatolian Shepherd Dog profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Anatolian Shepherd Dog Club of America, the FCI, OFA statistics and McMillan et al. 2024.
- **Shedding:** 7/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5; the club says adults are usually quiet).
- New: the breed club's advice on children, fencing and strangers, the FCI's 2018 renaming, OFA hip and elbow figures, and a UK median lifespan of 10.1 years.## 2026-12-16 — Redbone Coonhound profile, checked against sources

- Rewritten from the AKC and UKC standards, the AKC breed page, the National Redbone Coonhound Club and OFA statistics.
- **Shedding:** 5/10 → 6/10 (AKC 3 of 5). Energy stays at 9/10: the AKC scores 3 of 5 but says the breed "needs a lot of physical activity".
- New: the Birdsong foundation and "saddleback" history, the breed club's health-testing policy, and the OFA hip figure.## 2026-12-16 — Australian Cattle Dog profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the AKC's breed guide, the Australian Cattle Dog Club of America, the OFA, Australian deafness studies, an Italian eye-disease study and McMillan et al. 2024.
- **Energy:** 9/10 → 10/10 (AKC 5 of 5). **Barking:** 5/10 → 2/10 (AKC 1 of 5).
- New: the Dingo, Elliot and Bagust history, the AKC's advice on children and older-children homes, deafness and PRA figures, and a lifespan median of 14 years.## 2026-12-16 — American Staffordshire Terrier profile, checked against sources

- Rewritten from the AKC and FCI standards, the AKC breed page, the Staffordshire Terrier Club of America, the OFA, studies of cerebellar ataxia and skin disease, and McMillan et al. 2024.
- **Shedding:** 3/10 → 4/10 (AKC 2 of 5). Energy stays at 7/10: the AKC scores 3 of 5 but says the breed "requires a lot of exercise".
- New: the name history from Staffordshire Terrier to AmStaff, the club's and AKC's warnings about other dogs, a section on breed-specific laws and insurance, and the ataxia, hip and lifespan figures.## 2026-12-16 — Lagotto Romagnolo profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Lagotto Romagnolo Club of America, the OFA, and studies of juvenile epilepsy, storage disease and eye disease.
- No numeric changes: size, lifespan and scores already matched the AKC. The page now gives the breed club's lower lifespan experience (10–13 years) beside the AKC's 15–17.
- New: the Ravenna water-dog and truffle-dog history, the club's candid answers on children, barking and grooming, and OFA carrier rates for the two DNA-tested diseases.## 2026-12-16 — Bracco Italiano profile, checked against sources

- Rewritten from the AKC, Kennel Club and FCI standards, the AKC breed page, the Bracco Italiano Club of America, the UK Bracco Italiano Club, the OFA, a kidney disease study and McMillan et al. 2024.
- **Height:** 22–26 → 21–27 in and **weight:** 55–88 → 55–90 lb (AKC standard).
- **Barking:** 5/10 → 4/10: the AKC scores 2 of 5, but the UK breed club describes a noisy, vocal breed. The page explains both.
- New: the Renaissance history and 20th-century revival, the US club's causes of death and gastropexy advice, kidney amyloidosis, and lifespan figures from three sources.## 2026-12-16 — Poodle profile, checked against sources

- Rewritten from the AKC and Kennel Club standards, the AKC pages for Standard, Miniature and Toy Poodles, the Poodle Club of America, studies of Addison's disease, sebaceous adenitis, neonatal encephalopathy and kneecap luxation, Swedish survival data and McMillan et al. 2024.
- **Height:** 10–24 → 10–27 in (PCA: most Standards 22–27 in). **Weight:** 6–70 → 4–70 lb (AKC Toy 4–6 lb).
- **Lifespan:** 12–15 → 10–18 years (AKC). **Energy:** 7/10 → 8/10 (AKC 4 of 5). **Barking:** 5/10 → 7/10 (AKC 4 of 5).
- New: the three sizes and their tests, the German water-dog history and the purpose of the clip, Standard Poodle health figures and a lifespan median of 14.0 years.## 2026-12-16 — Pug profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Pug Dog Club of America, VetCompass and Cambridge studies of Pug health and breathing, a heat-illness study, eye, brain and spine studies, and McMillan et al. 2024.
- **Energy:** 5/10 → 6/10 (AKC 3 of 5). **Shedding:** 6/10 → 8/10 (AKC 4 of 5). **Barking:** 5/10 → 2/10 (AKC 1 of 5).
- New: the Chinese and Dutch royal history, the Kennel Club's Breed Watch Category 3 concerns and breathing grading scheme, VetCompass odds for airway disease, corneal ulcers and obesity, and a lifespan median of 11.6 years.## 2026-12-16 — Rottweiler profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the American Rottweiler Club's health statement, the OFA, VetCompass studies of osteosarcoma, elbow disease, cruciate rupture and neutering, a subaortic stenosis study and McMillan et al. 2024.
- **Lifespan:** 8–10 → 9–10 years (AKC). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 5/10 → 2/10 (AKC 1 of 5, "only to alert").
- New: the Roman drover and Rottweil butcher's dog history, the Kennel Club's call for responsible owners, the osteosarcoma, joint and heart figures, and the Australian neutering and lifespan finding.## 2026-12-16 — Cavalier King Charles Spaniel profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the American Cavalier King Charles Spaniel Club, VetCompass and Danish heart studies, four syringomyelia screening studies and McMillan et al. 2024.
- **Energy:** 5/10 → 6/10 (AKC 3 of 5). **Shedding:** 5/10 → 4/10 (AKC 2 of 5). **Barking:** 3/10 → 5/10 (AKC 3 of 5).
- New: the royal history and 1920s revival, mitral valve disease and syringomyelia figures, the Kennel Club's required tests and a lifespan median of 11.8 years.## 2026-12-16 — Dachshund profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Dachshund Club of America, the UK Dachshund Breed Council, studies on disc disease, cord1 PRA and Lafora disease, and McMillan et al. 2024.
- **Height:** 8–9 → 5–9 in and **weight:** 16–32 → 11–32 lb, covering both sizes as the AKC's own breed record does.
- **Shedding:** 5/10 → 4/10 (AKC 2 of 5). **Barking:** 7/10 → 8/10 (AKC 5 of 5).
- New: the two sizes and six UK varieties, the Breed Council's survey figures on barking, aggression and housetraining, the mixed evidence on jumping and exercise, and disc disease prevalence by variety.## 2026-12-16 — Bernese Mountain Dog profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Bernese Mountain Dog Club of America, the OFA, studies of Bernese lifespan, cancer and degenerative myelopathy, and McMillan et al. 2024.
- **Height:** 23–28 → 23–27.5 in (AKC). **Shedding:** 8/10 → 10/10 (AKC 5 of 5).
- **Energy** stays at 6/10: the AKC scores it 4 of 5, but both the AKC and the breed club describe 30 minutes of moderate exercise a day. The page explains this.
- New: the canton of Bern and Albert Heim history, the club's caution about small children and heat, cancer as the main cause of early death, degenerative myelopathy and five lifespan figures.## 2026-12-16 — Cane Corso profile, checked against sources

- Rewritten from the AKC and FCI standards, the AKC breed page, the Cane Corso Association of America, the OFA, studies on hip dysplasia, eye disorders and cherry eye, a 2017 lifespan study and McMillan et al. 2024.
- **Height:** 23–27 → 23.5–27.5 in (AKC). **Weight:** 88–120 → 88–110 lb (FCI 40–50 kg; the AKC gives no figure).
- **Energy:** 6/10 → 8/10 (AKC 4 of 5; "a mile in the morning and again in the evening").
- New: the molosser history and 1970s revival, the club's warnings about dominance and experienced owners, the OFA and French hip results, eye disorders and cherry eye, and lifespan medians of 9.29 and 8.1 years.## 2026-12-16 — Labrador Retriever profile, checked against sources

- Rewritten from the AKC and Kennel Club standards, breed pages and Breed Watch, the Labrador Retriever Club, the OFA, the VetCompass Labrador study, studies on the POMC deletion, exercise-induced collapse, centronuclear myopathy and cruciate ligament rupture, and McMillan et al. 2024.
- **Height:** 21–24 → 21.5–24.5 in (AKC). **Lifespan:** 10–12 → 11–13 years (AKC; VetCompass median 12.0, McMillan 13.1).
- **Energy:** 8/10 → 10/10 (AKC 5 of 5). **Shedding:** 7/10 → 8/10 (AKC 4 of 5). **Barking:** 4/10 → 5/10 (AKC 3 of 5).
- New: the St John's dog and Earl of Malmesbury history, Breed Watch concerns, the POMC appetite gene, chocolate Labs' shorter lifespan and more ear infections, and the CHIC tests.## 2026-12-16 — Komondor profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Komondor Club of America, the OFA and a study on inherited cobalamin malabsorption.
- **Weight:** 80–130 → 80–135 lb (UK standard: dogs up to 135 lb). **Energy:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5; the club says some bark constantly).
- New: the Magyar history, how cords form and are split, the club's warnings about guarding and dog parks, the required health tests, cobalamin malabsorption and anaesthetic sensitivity.## 2026-12-16 — Australian Shepherd profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the United States Australian Shepherd Association, the OFA, studies on MDR1, hereditary cataract, epilepsy and merle eye defects, and McMillan et al. 2024.
- **Energy:** 9/10 → 10/10 (AKC 5 of 5). **Shedding:** 7/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- New: the Basque and California history behind the misleading name, the Kennel Club's merle-to-merle rule, the club's required and recommended tests, MDR1 drug sensitivity, HSF4 cataract and epilepsy.## 2026-12-15 — Jack Russell Terrier profile, checked against sources

- Rewritten from the Kennel Club and FCI standards, the Kennel Club breed page, the Jack Russell Terrier Club of America, the AKC's Russell and Parson Russell pages, studies on lens luxation, ataxia, deafness and kneecap luxation, VetCompass life tables and McMillan et al. 2024.
- **Height:** 10–15 → 10–12 in, and **weight:** 13–17 → 11–13 lb, following the Kennel Club and FCI Jack Russell standards. The old weight was the AKC's figure for the Parson Russell. The page explains the JRTCA's 10–15 in.
- **Lifespan:** 13–16 → 12–15 years (VetCompass 12.7, McMillan median 13.3).
- New: the naming tangle between the Kennel Club, FCI, AKC and JRTCA, the club's warnings about small pets, other dogs and children under 6, and the health tests.## 2026-12-15 — German Shorthaired Pointer profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the German Shorthaired Pointer Club of America, the OFA, studies on cone degeneration, exfoliative cutaneous lupus and von Willebrand disease, and McMillan et al. 2024.
- **Energy:** 9/10 → 10/10 (AKC 5 of 5). **Shedding:** 5/10 → 6/10 (AKC 3 of 5).
- New: Prince Albrecht zu Solms-Braunfels and the 1930 AKC registration, the demanding 6-month-to-3-year stage, the bloat warning around meals, the club's required health tests, cone degeneration and the inherited lupus.## 2026-12-15 — Belgian Malinois profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the American Belgian Malinois Club, the OFA, studies on spongy degeneration with cerebellar ataxia, heat stroke and military working dogs, and McMillan et al. 2024.
- **Energy:** 9/10 → 8/10 (AKC 4 of 5). **Barking:** 7/10 → 5/10 (AKC 3 of 5).
- Removed: unsourced claims of "two to three hours" of exercise, heel-nipping and anxiety.
- New: the Malines and Seal Team Six history, the club's warnings about novices and long working hours, the OFA hip and elbow results, SDCA1 and SDCA2, heat stroke, and lifespan figures from four sources.## 2026-12-15 — Bloodhound and Bullmastiff child-friendly scores lowered

- **Child-friendly:** 7/10 → 6/10 for both. The AKC rates each 3 of 5 with young children, and both breed clubs warn that the dogs can knock small children over.
- The FAQ answers and the Bloodhound vs Redbone Coonhound comparison now quote 6/10.

## 2026-12-15 — Chow Chow profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Chow Chow Club, the OFA, VetCompass and other studies on heat illness, entropion, elbow dysplasia and gastric cancer, and McMillan et al. 2024.
- **Energy:** 4/10 → 6/10 (AKC 3 of 5). **Barking:** 5/10 → 2/10 (AKC 1 of 5; the club calls Chows quiet).
- **Shedding** stays at 7/10: the AKC scores it 3 of 5, but describes a profuse double coat, and the Kennel Club says to groom every day. The page explains this.
- New: the Han Dynasty history, limited side vision, the heat-illness risk, the OFA elbow results (the worst of any breed), entropion and gastric cancer.

## 2026-12-15 — Chinese Shar-Pei profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Chinese Shar-Pei Club of America, the OFA, VetCompass and other studies on entropion, ear disease, Shar-Pei fever and amyloidosis, and McMillan et al. 2024.
- **Energy:** 5/10 → 6/10 (AKC 3 of 5). **Shedding:** 3/10 → 6/10 (AKC 3 of 5; the Kennel Club says the breed sheds).
- The page gives both lifespan figures: the McMillan median of 10.6 years and the VetCompass median of 7.3 years among dogs that died.
- New: the Han Dynasty and Matgo Law history, ear care, Breed Watch concerns, entropion, ear infections, Shar-Pei fever and amyloidosis with the conflicting genetic studies, and demodicosis.

## 2026-12-15 — Cardigan Welsh Corgi profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Cardigan Welsh Corgi Club of America, the OFA, studies on PRA (rcd3) and X-linked SCID, and McMillan et al. 2024.
- **Energy:** 6/10 → 8/10 (AKC 4 of 5). **Shedding:** 7/10 → 6/10 (AKC 3 of 5; the club says about twice a year). **Barking:** 6/10 → 8/10 (AKC 5 of 5, "very vocal").
- Removed: unsourced claims about nipping at children's heels and "45 to 60 minutes" of exercise.
- New: the Cardiganshire history, back care and weight control, the CHIC tests, degenerative myelopathy figures from the OFA, PRA (rcd3) and X-linked SCID.

## 2026-12-15 — Bullmastiff profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the American Bullmastiff Association, the OFA, VetCompass Australia, studies on lymphoma, subaortic stenosis, hip dysplasia, kidney disease and cystine stones, and McMillan et al. 2024.
- **Energy:** 4/10 → 6/10 (AKC 4 of 5, but its text describes moderate exercise and not a running partner, so the score sits below the AKC conversion; the Kennel Club suggests more than two hours a day). **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 3/10 → 2/10 (AKC 1 of 5).
- New: the Gamekeeper's Night Dog history, the club's warnings about children, other males and who the breed suits, the cancer and bloat risks, subaortic stenosis, and the Australian and UK lifespan studies.

## 2026-12-15 — Bull Terrier profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Bull Terrier Club of America, the OFA, studies on deafness, kidney and heart disease, lethal acrodermatitis and tail chasing, and McMillan et al. 2024.
- **Shedding:** 5/10 → 6/10 (AKC 3 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5; the AKC says they don't bark without good reason).
- New: James Hinks and the white and coloured varieties, the club's advice on time alone and other dogs, deafness in white puppies, hereditary nephritis, polycystic kidney disease, heart disease, lethal acrodermatitis and tail chasing.

## 2026-12-15 — Border Terrier profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Border Terrier Club of America, the OFA, studies on canine epileptoid cramping syndrome, gallbladder mucocele, epilepsy and Cushing's syndrome, and McMillan et al. 2024.
- **Height:** 10–11 → 12–15 inches. **Weight:** 11–15 → 11.5–15.5 lb (AKC and Kennel Club standards).
- **Energy:** 8/10 → 6/10 (AKC 3 of 5). **Shedding:** 3/10 → 4/10 (AKC 2 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- Removed: "shaking puppy syndrome", which no source supports for this breed.
- New: the Border fox-hunting origins, hand-stripping, canine epileptoid cramping syndrome ("Spike's disease"), gallbladder mucocele, epilepsy, Cushing's syndrome and SLEM.

## 2026-12-15 — Bloodhound profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the American Bloodhound Club, the OFA, a UK study of bloat in pedigree dogs, and McMillan et al. 2024.
- **Barking:** 7/10 → 8/10 (AKC 5 of 5).
- New: the scent-trailing history and police work, the bloat warning, swallowed objects, skin folds and eyelids.

## 2026-12-15 — Bichon Frise profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Bichon Frise Club of America, the OFA, studies on Cushing's syndrome, bladder stones, cataracts and diabetes, and McMillan et al. 2024.
- **Height:** 9–12 → 9.5–11.5 inches (AKC standard).
- **Energy** stays at 6/10: the AKC scores it 4 of 5 but calls the breed only somewhat active. The page explains this.
- New: the Canary Islands history, the grooming commitment, the AKC hypoallergenic listing, Cushing's syndrome, bladder stones, cataracts, kneecaps and diabetes.

## 2026-12-15 — Basset Hound profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Basset Hound Club of America, the OFA, studies on ear disease, glaucoma and back problems, and McMillan et al. 2024.
- **Height:** 11–15 → 13–15 inches (AKC standard). **Life expectancy:** 10–12 → 12–13 years (AKC).
- **Energy:** 3/10 → 4/10 (AKC 2 of 5). **Barking:** 6/10 → 7/10 (AKC 4 of 5).
- **Shedding** stays at 5/10: the AKC scores it 2 of 5, but its own text says Bassets shed profusely and the Kennel Club says they shed. The page explains this.
- New: scent-hound origins, ear and eyelid care, glaucoma, back problems, weight control and the conditions the club says have no DNA test yet.

## 2026-12-15 — Basenji profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Basenji Club of America material hosted by the AKC, the OFA, studies on Fanconi syndrome, PRA, IPSID and pyruvate kinase deficiency, and McMillan et al. 2024.
- **Shedding:** 3/10 → 4/10 (AKC 2 of 5).
- New: the barkless yodel, the AKC's warning never to let a Basenji run loose, Fanconi syndrome and its DNA test, PRA, IPSID, pyruvate kinase deficiency and the thyroid tests.

## 2026-12-15 — Alaskan Malamute profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Alaskan Malamute Club of America, the OFA, studies on polyneuropathy, chondrodysplasia and day blindness, and McMillan et al. 2024.
- **Weight:** 75–100 → 75–85 lb (AKC standard and breed page).
- **Shedding:** 9/10 → 7/10. The AKC scores it 3 of 5, but the page explains the daily brushing and twice-yearly moult, so the score stays above the AKC conversion. **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- New: Arctic freighting origins, the club's required and recommended tests, polyneuropathy, chondrodysplasia, day blindness and zinc-responsive dermatosis.

## 2026-12-15 — Airedale Terrier profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Airedale Terrier Club
  of America, the OFA, studies on heart disease, bladder tumours and seasonal flank alopecia,
  and McMillan et al. 2024.
- **Height:** 21–24 → 22–24 inches (UK standard; the AKC gives about 23). **Weight:**
  40–65 → 50–70 lb. **Life expectancy:** 10–13 → 11–14 years (both AKC).
- **Energy:** 8/10 → 6/10 (AKC 3 of 5). **Shedding:** 4/10 → 2/10 (AKC 1 of 5; the Kennel
  Club lists the breed as non-shedding, but it is not on the AKC hypoallergenic list).
  **Barking:** 6/10 → 5/10 (AKC 3 of 5).
- New: the Aire valley origins, the wire coat and hand-stripping, the CHIC tests and the
  heart, bladder-tumour and heat findings.

## 2026-12-15 — Afghan Hound profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Afghan Hound Club
  of America, the OFA, studies on chylothorax, lung lobe torsion and hereditary myelopathy,
  and McMillan et al. 2024.
- **Life expectancy:** 12–15 → 12–18 years (AKC). The page also gives the McMillan median
  of 11.1 years.
- **Energy:** 6/10 → 8/10 (AKC 4 of 5). **Shedding:** 5/10 → 2/10 (AKC 1 of 5; on the AKC
  hypoallergenic list). **Barking:** 3/10 → 5/10 (AKC 3 of 5).
- New: coursing origins and the sighthound chase instinct, the coat-care commitment,
  chylothorax, lung lobe torsion, hereditary myelopathy and the CHIC tests.

## 2026-12-15 — Swedish Vallhund profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Swedish Vallhund
  Club of America, the OFA, Cooper et al. 2014, Ahonen et al. 2014, the 2017 MERTK study,
  the 2008 short-tail study and McMillan et al. 2024.
- **Height:** 11–13 in → 11.5–13.75 in (AKC standard).
- **Shedding:** 6/10 → 7/10 (AKC 4 of 5).
- **Barking:** 7/10 → 6/10. The AKC rates barking 3 of 5 but calls the breed talkative,
  so it is scored one step above the usual conversion and the page says why.
- New: Vallhund retinopathy and its MERTK finding, OFA hip results, natural bobtails,
  and the McMillan median lifespan of 14 years (61 dogs).

## 2026-12-15 — Boykin Spaniel profile, checked against sources

- Rewritten from the AKC standard and breed page, the Boykin Spaniel Club and Breeders
  Association of America, the Boykin Spaniel Society, the OFA, Wang et al. 1999,
  Minor et al. 2011 and Olby et al. 2020.
- **Shedding:** 5/10 → 6/10 (AKC 3 of 5; club: moderate shedder). Height, weight,
  lifespan, energy and barking already matched the AKC.
- New: the Dumpy origin story, state dog since 1985, hip dysplasia (25.3% of OFA hip
  results), exercise-induced collapse, collie eye anomaly, degenerative myelopathy,
  pulmonic stenosis, myotubular myopathy, the six CHIC tests, ear and dental care.

## 2026-12-15 — American English Coonhound profile, checked against sources

- Rewritten from the AKC standard and breed page, the United Kennel Club standard, the
  OFA and McMillan et al. 2024 (the breed is not in it).
- **Height:** 21–27 in → 23–26 in (AKC standard: males 24–26, females 23–25).
  **Weight:** 40–65 lb → 45–65 lb (AKC breed page). **Energy:** 9/10 → 8/10 (AKC 4 of 5).
  **Shedding:** 5/10 → 4/10 (AKC 2 of 5). **Barking:** 8/10 → 7/10 (AKC 4 of 5).
- New: never off lead, strong prey drive, best for experienced owners, weekly ear checks,
  weight gain with age, bloat. Says plainly that there are no recommended health tests,
  no CHIC programme and no published health or lifespan study.

## 2026-12-15 — Siberian Husky profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the Siberian Husky
  Club of America, the OFA, a 2021 cataract study, White et al. 2001, a University of
  Minnesota dermatology text, Teng et al. 2022 and McMillan et al. 2024.
- **Barking:** 6/10 → 8/10 (AKC 5 of 5, which counts howling). Height, weight,
  lifespan and shedding (8/10, AKC 4 of 5) already matched.
- New: never off lead, needs company, digging, strong prey drive toward cats and small
  pets, not a watchdog, easy keeper, CHIC tests (eyes, hips, SHPN1 and SPS1 DNA),
  juvenile cataracts at 3.5 years on average, OFA hip and eye figures, zinc-responsive
  dermatosis, lifespan median of 11.9 years.
- Left out: Balto. The AKC calls him Seppala's lead dog on the final leg, which no other
  source we read supports.

## 2026-12-15 — Shih Tzu profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the American Shih Tzu
  Club, UFAW, Cornell, Merck, Dale et al. 2024 (VetCompass), O'Neill et al. 2017 and
  McMillan et al. 2024.
- **Shedding:** 3/10 → 2/10 (AKC 1 of 5; Kennel Club: non-shedding). **Barking:**
  6/10 → 5/10 (AKC 3 of 5). Height, weight and lifespan already matched the AKC.
- New: heat and swimming, the disagreement over breathing problems (club: most
  unaffected; UFAW: many affected; Kennel Club BOAS test from 2027), corneal ulcers
  (3.45%), dry eye, dental disease, disc disease, juvenile renal dysplasia, CHIC tests,
  UK mean weight of 7.9 kg, lifespan medians of 12.8 and 12.7 years.
- Removed: "often suggested" as hypoallergenic (it is not on the AKC list).

## 2026-12-15 — Shiba Inu profile, checked against sources

- Rewritten from the AKC and Kennel Club standards and breed pages, the National Shiba
  Club of America, the OFA, Kato et al. 2006 (glaucoma), Thomsen et al. 2023 (atopic
  dermatitis), Inoue et al. 2018 and McMillan et al. 2024.
- **Height:** 13–17 in → 13.5–16.5 in (AKC standard: males 14½–16½, females 13½–15½).
  Weight (17–23 lb) and lifespan (13–16 years) already matched the AKC.
- **Shedding** stays 7/10 although the AKC scores 3 of 5: the AKC's own grooming text
  says Shibas shed a lot, and the club says they blow their coat twice a year.
- New: never reliable off lead, escape-proof fencing, dog aggression in un-neutered
  males, children over six, allergies, glaucoma (33% of glaucoma cases in a Japanese
  study), thyroid, hips/eyes/kneecaps tests, UK gonioscopy and gangliosidosis DNA tests,
  lifespan medians of 14.6 and 15.7 years, the three surviving types.

## 2026-12-15 — Yorkshire Terrier profile, checked against sources

- First of the second batch in `docs/growth/profile-upgrades.md`, rewritten from the AKC
  and Kennel Club standards and breed pages, the Yorkshire Terrier Club of America, the
  OFA, Cornell, Merck, O'Neill et al. 2025 (VetCompass), Wallis et al. 2019 and McMillan
  et al. 2024.
- Numbers unchanged (7–8 in, 4–7 lb, 11–15 years match the AKC). New: the 7 lb ceiling
  versus a UK median pet weight of 5.06 kg, blue-and-tan only, dental disease (21.1%;
  98% of young Yorkies with early periodontitis), kneecaps, liver shunt, collapsing
  windpipe, Legg-Calvé-Perthes, low blood sugar in toy puppies, club and CHIC tests,
  lifespan medians of 13.3 and 13.56 years.
- Removed unsourced claims: "30 to 45 minutes" of exercise, snapping when startled,
  "not ideal for first-time owners", and the hypoallergenic answer that contradicted
  the AKC list.

## 2026-12-15 — Thin pages held back from search

- After AdSense turned the site down for "low value content", 44 thin pages now carry
  `noindex, follow` and are out of the sitemap and `llms.txt`:
  - the 14 trait-ranking sub-pages under `/data/breed-trait-rankings/` (one table
    re-sorted 14 ways; only 9–14% of each page's text is its own). The hub page stays
    indexed;
  - the 30 translated calculators under `/de/`, `/es/`, `/fr/`, `/he/`, `/it/`, `/pt/`
    (185–600 words each). Their hreflang links come off the English calculators too.
    The two Italian articles stay indexed.
- One switch per section in `data/noindex-sections.json`; set a key to false once those
  pages are expanded and they return to the pages, the sitemap and hreflang together.

## 2026-12-13 — Pomeranian profile, checked against sources

- Twentieth and last profile from `docs/growth/profile-upgrades.md`, rewritten from the
  AKC and Kennel Club standards, breed pages and Breed Watch, the American Pomeranian
  Club, the OFA, Cornell, Merck, O'Neill et al. 2016 and a 2024 UK lifespan study.
- **Shedding:** 6/10 → 4/10 (AKC 2 of 5; the Kennel Club just says it sheds).
  **Barking:** 8/10 → 7/10 (AKC 4 of 5).
- New: safety for a 3–7 lb dog (fences, birds of prey, jumping off furniture), weekly
  grooming, housetraining, slipping kneecaps (odds ratio 6.5; 29.1% of OFA results),
  collapsing windpipe, alopecia X, thyroid, low blood sugar in puppies, CHIC tests,
  Breed Watch category 2, Queen Victoria's role, and the UK median of 12.2 years.

## 2026-12-13 — Pembroke Welsh Corgi profile, checked against sources

- Nineteenth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards and breed pages, the Pembroke Welsh Corgi Club of America, the
  OFA, Merck, Cornell, Coates et al. 2007, Brown et al. 2017 and a 2024 UK lifespan study.
- **Weight:** 24–30 lb → 20–30 lb (the UK standard gives 20–24 lb for bitches).
  Lifespan stays 12–15 years (breed club); the page also gives the AKC's 12–13 and the
  UK median of 13.2.
- New: herding and heel-nipping, heavy shedding, degenerative myelopathy (with OFA DNA
  results), hip dysplasia, IVDD, von Willebrand disease, CHIC tests, and the history
  from the 1107 Flemish weavers to Queen Elizabeth II.

## 2026-12-13 — Miniature Schnauzer profile, checked against sources

- Eighteenth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards and breed pages, the American Miniature Schnauzer Club and its
  2024 health statement, Merck, three PubMed studies and a 2024 UK lifespan study.
- **Barking:** 7/10 → 8/10 (AKC 5 of 5). Shedding stays 3/10: the AKC scores 3 of 5
  but says the breed sheds very little, and the Kennel Club says it doesn't shed.
- New: colours (white accepted in the UK, not by the AKC), prey drive, clipping every
  5–8 weeks, the AKC allergy list, pancreatitis, high blood fats, calcium oxalate stones,
  sick sinus syndrome, diabetes risk, the club's tests and the UK median of 13.3 years.

## 2026-12-13 — Mastiff profile, checked against sources

- Seventeenth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards, breed pages and Breed Watch, the Mastiff Club of America and its
  2025 health statement, the OFA, Merck and a 2024 UK lifespan study.
- **Height:** 27–30 in → 27.5–36 in. 30 and 27½ are the AKC's minimums, with no upper
  limit; the breed club says up to 36 in for exceptionally tall dogs.
  **Barking:** 3/10 → 2/10 (AKC 1 of 5).
- New: puppy exercise limits, drool, sensitivity in training, the club's test list,
  cystinuria, bloat, Breed Watch category 3, near-extinction in Britain after WWII, and
  the UK median lifespan of 9.0 years.

## 2026-12-13 — Havanese profile, checked against sources

- Sixteenth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards and breed pages, the Havanese Club of America, the OFA, Merck,
  two PubMed studies of skeletal defects and a 2024 UK lifespan study.
- **Height:** 8–11 in → 8.5–11.5 in (AKC standard's acceptable range).
  Barking stays 6/10: the AKC scores 4 of 5 but says Havanese usually keep it to a minimum.
- New: daily grooming, time alone, the AKC's mixed messages on allergies, bowed forelegs,
  Legg-Calvé-Perthes disease, cataracts, CHIC tests, the 1959 Cuban exodus and the
  the Goodales' six dogs plus five more, and the UK median of 14.5 years (from only 56 deaths).

## 2026-12-13 — Great Dane profile, checked against sources

- Fifteenth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards and breed pages, the OFA, the American College of Veterinary
  Surgeons, Cornell, Ward et al. 2003 on preventive
  gastropexy, and a 2024 UK lifespan study.
- **Barking:** 4/10 → 5/10 (AKC 3 of 5).
- New: bloat (GDV) as the AKC's "number-one killer of Danes" and preventive gastropexy,
  dilated cardiomyopathy, bone cancer, puppy growth, CHIC tests and the UK median of
  10.6 years. Removed unsupported claims about stairs, costs and lifespans under 10.
- Rewords the allergy sentence in the German Shepherd and Golden Retriever FAQs, which
  repeated the French Bulldog's word for word and failed the duplication check.

## 2026-12-13 — Golden Retriever profile, checked against sources

- Fourteenth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards and breed pages, the Golden Retriever Club of America, the OFA,
  Merck, the Golden Retriever Lifetime Study and a 2024 UK lifespan study.
- **Barking:** 4/10 → 2/10 (AKC 1 of 5).
- New: cancer as the main health concern (70% of the first 352 deaths in the Lifetime
  Study; the club's 1998 survey), heart (SAS) and eye disease, CHIC tests and the UK median.

## 2026-12-13 — German Shepherd Dog profile, checked against sources

- Thirteenth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards and breed pages, the German Shepherd Dog Club of America, the
  OFA, Merck and two UK lifespan studies (2017 and 2024).
- **Shedding:** 9/10 → 8/10 (AKC 4 of 5). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
  Lifespan stays 9–13 years: the AKC says 12–14, but UK medians are 11.3 and 10.3.
- History corrected (northern and central Germany, the first club, the Alsatian name).
  New: CHIC and Kennel Club tests, degenerative myelopathy, bloat, EPI, perianal fistula.
- Also corrects the French Bulldog entry below, which wrongly listed OFA/CHIC tests.

## 2026-12-13 — French Bulldog profile, checked against sources

- Twelfth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards, the AKC breed page, the French Bull Dog Club of America, the
  University of Cambridge BOAS research, UFAW, Merck and a 2024 UK lifespan study.
- **Barking:** 3/10 → 2/10 (AKC 1 of 5).
- New: breathing problems (BOAS) and the Kennel Club/Cambridge grading scheme, heat and
  water safety, spine and hemivertebrae, the breed club's and Kennel Club's health tests, and the UK
  median lifespan of 9.8 years. Removed an unsupported claim about apartments.

## 2026-12-13 — Doberman Pinscher profile, checked against sources

- Eleventh profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards, the AKC breed page, the Doberman Pinscher Club of America, the
  OFA, Merck, Cornell, Wess et al. 2010 and a 2024 UK lifespan study.
- **Lifespan:** 10–13 → 10–12 years (AKC). **Barking:** 6/10 → 5/10 (AKC 3 of 5).
  **Shedding:** 5/10 → 7/10 (AKC 4 of 5, same mapping as the Border Collie's barking).
- New: DCM (Merck: up to 20% sudden death; 58.2% cumulative prevalence in Wess 2010),
  the club's yearly Holter/echo advice and its caution on PDK4/TTN DNA tests, vWD,
  wobbler syndrome, CHIC tests, US vs UK ears/tails/colours, the club's warnings on
  babies and long hours alone. UK median lifespan 11.2 years.

## 2026-12-13 — Chihuahua profile, checked against sources

- Tenth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards, the AKC breed page, the Chihuahua Club of America, two UK
  VetCompass studies, VCA and a 2024 UK lifespan study. Scores already matched the AKC.
- **Lifespan kept at 12–16 years**, not the AKC's 14–16: UK data show a median of 11.8
  (McMillan 2024) and a median age at death of 8.2 (O'Neill 2020); the page explains.
- New: the AKC's 1-of-5 rating with young children, teacup labels (breed club),
  dental disease as the most common disorder, molera and hydrocephalus, patellar
  luxation odds. FAQ "hypoallergenic" quick answer corrected to "No".

## 2026-12-13 — Bulldog profile, checked against sources

- Ninth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards, the AKC and Kennel Club breed pages and Breed Watch, the
  Bulldog Club of America, Cambridge BOAS research, three UK VetCompass/RVC studies and
  a 2024 UK lifespan study. Size, lifespan and scores already matched the AKC.
- New: BOAS and Cambridge grading, heat (about 14× the odds of heat-related illness of
  Labradors), water and stairs, skin folds and cherry eye (2022 UK study of 2,662 dogs),
  caesarean rate (>80%), Breed Watch category 3 concerns, BCA and KC health tests,
  UK median lifespan 9.8 years. Removed unsourced and dismissive wording.

## 2026-12-13 — Boxer profile, checked against sources

- Eighth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards, the AKC breed page, the American Boxer Club, the Merck
  Veterinary Manual, the American College of Veterinary Surgeons, a PubMed abstract on
  corneal ulcers and a 2024 UK lifespan study.
- **Shedding:** 5/10 → 4/10, matching the AKC's 2 of 5 (same mapping as the Boston).
- New: US and UK sizes, white Boxers (20–25% of births, 18% deaf, per the breed club),
  same-sex caution with other dogs, heat and cold sensitivity, the club's health
  screening (hips, thyroid, Doppler for aortic stenosis, yearly Holter for ARVC, DM
  DNA test), cancer and mast cell tumours, UK median lifespan 11.3 years. Removed
  unsourced claims ("at least an hour", bloat, "devastatingly common" cancer wording).

## 2026-12-13 — Boston Terrier profile, checked against sources

- Seventh profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards, the AKC breed page, the Boston Terrier Club of America, Kennel
  Club BOAS research and its grading scheme, a 14-breed BOAS study (PLOS One), the Merck
  Veterinary Manual, a PubMed abstract on HSF4 cataract and a 2024 UK lifespan study.
- **Height:** 15–17 in → 10–12 in, the AKC breed page's figure. Neither breed standard
  gives a height (Bostons are shown by weight class), and no other source gave 15–17.
- **Barking:** 5/10 → 3/10, matching the AKC's 2 of 5 (same mapping as the Akita).
- New: weight classes and required white markings, BOAS figures (Kennel Club study and
  the breed club's 2024 grading results), eye care and the HSF4 cataract test, the
  club's four recommended health checks, UK median lifespan 11.8 years. Removed
  unsourced claims ("cataract surgery around age 8", allergies, 20–30-minute walks).

## 2026-12-13 — Border Collie profile, checked against sources

- Sixth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC
  standard (2015), the AKC breed and history pages, the Kennel Club standard, the
  Border Collie Society of America, the United States Border Collie Club, the
  International Sheep Dog Society, PubMed abstracts, WSU, Minnesota, Cornell and a
  2024 UK lifespan study.
- **Barking:** the old answer said Border Collies "do not bark excessively". The
  AKC rates them 4 of 5. Barking score 5/10 → 7/10.
- **History:** the old text said the ISDS "formalized their recognition" in 1906
  and traced the breed to Roman dogs. It now says what the sources do: the ISDS
  keeps a working stud book, AKC recognition came in 1995, and some working-dog
  groups still oppose it.
- New: AKC and UK heights, rough and smooth coats, the herding-children caution
  (AKC: best with older children), the parent club's DNA tests and untestable
  conditions (epilepsy, lymphoma, Border Collie collapse), MDR1 under 5% (vs 70% in
  Collies), UK median lifespan 13.1 years. Removed unsourced claims ("two hours",
  10-mile hikes, cups of food, bloat, "surgery by age 8").

## 2026-12-13 — Beagle profile, checked against sources

- Fifth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC
  standard (2024), the AKC breed page, the Kennel Club standard, the National Beagle
  Club of America, Cornell, the Merck Veterinary Manual, PubMed abstracts, the USDA
  and a 2024 UK lifespan study.
- **Shedding first:** Search Console shows the page's searches are mostly about
  shedding, so a "Do Beagles shed?" section now comes second.
- **Lifespan:** 12–15 → 10–15 years, matching the AKC.
- **Sizes:** explains the AKC's 13-inch and 15-inch varieties and their weights.
  The site's 13–15 in / 20–30 lb figures (the larger variety) are unchanged; no
  source gives a minimum for the smaller one.
- **Fixed contradictions:** the old FAQ said Beagles are not easy to train and not a
  first dog; the AKC rates trainability 3 of 5 and the page now explains the real
  challenges (nose, voice, time alone).
- New: the breed club's health tests (including MLS), its four-to-five-hours-alone
  guidance, five-foot fences, obesity risk, UK median lifespan 12.5 years, USDA
  detector Beagles. Removed unsourced claims (Honeywood, "one to two hours", cups of
  food, glaucoma).
- Corrected the Collie entry below: the AKC rates the Beagle 4 of 5 for barking, not 5.

## 2026-12-13 — Akita profile, checked against sources

- Fourth profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC
  standard (2022), the AKC breed pages for the Akita and the Japanese Akitainu, both
  Kennel Club standards, the Akita Club of America, the Merck Veterinary Manual, a
  PubMed abstract on uveodermatologic syndrome and a 2024 UK lifespan study.
- **Other dogs:** now leads with the AKC's 1 of 5 and the club's advice: same-sex
  aggression that may appear only at maturity, no two same-sex Akitas, no dog parks.
- **Apartments:** the AKC says a well-exercised Akita can do well in a relatively
  small home; the old article said they were not ideal for apartments.
- **Shedding:** 7/10 → 6/10, matching the AKC's 3 of 5 (same mapping as the Collie).
- New: the Akita / American Akita / Japanese Akitainu naming, food guarding, the
  club's health tests and concerns (bloat signs, sebaceous adenitis, VKH-like
  syndrome), UK median lifespan 11.4 years. Removed unsourced claims (samurai,
  "one hour" of exercise, cups of food, "intelligence 7/10" in the FAQ).

## 2026-12-13 — Collie profile, checked against sources

- Third profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  both Kennel Club standards (Rough and Smooth), the AKC breed page, the Collie Club
  of America, Washington State University on MDR1, the Merck Veterinary Manual,
  Cornell and a 2024 UK lifespan study.
- **Barking:** the old answer said Collies "do not bark a lot". The AKC rates them
  5 of 5, the top of its scale. Barking score 5/10 → 8/10, level with the Shetland
  Sheepdog and Beagle on this site. (Corrected 2026-12-13: this entry first said the
  AKC also rates the Beagle 5; it rates it 4.)
- **Shedding:** 8/10 → 6/10, matching the AKC's 3 of 5; the quick answer said
  "heavily". Collies shed in bursts, which the page now explains.
- **First-time owners:** the article recommended Collies to them and the FAQ said
  no. Now one answer, from the AKC's ratings.
- New: Rough and Smooth explained; the US and UK size difference; the MDR1 drug
  sensitivity (about three in four US Collies, per WSU), including where the club
  and WSU disagree on ivermectin; the club's health tests; UK median lifespan 13.3
  years. Removed unsourced figures (exercise hours, cups of food, bath intervals).

## 2026-12-12 — Chesapeake Bay Retriever profile, checked against sources

- Second profile from `docs/growth/profile-upgrades.md`, rewritten from the AKC and
  Kennel Club standards, the AKC breed page and history, the American Chesapeake
  Club health statement, the Merck Veterinary Manual and a 2024 UK lifespan study.
- The figures on the page were already right; the text was not. Removed claims no
  source supports: "an hour or two" of exercise, "3 to 4 cups" of food, a puppy
  taking "hours" to learn sit, a dog opening a gate "after watching once".
- **History:** the old text had the AKC recognising the breed in 1878 and the
  founding dogs crossed with "local hounds". The AKC's own pages give 1878 and
  1888, and its history says coonhounds were "very likely" one contributor; the
  page now says exactly that.
- New: the coat and colour rules from both standards, the four health tests the
  breed club asks for, the UK median lifespan (11.6 years, small sample), and the
  Maryland state dog. All eleven FAQ answers rewritten.

## 2026-12-12 — Cairn Terrier profile, checked against sources

- The first profile from `docs/growth/profile-upgrades.md`. Rewritten from the AKC
  and Kennel Club standards, the AKC breed page, the Cairn Terrier Club of America
  and a 2024 UK lifespan study. Sources are listed at the end of the page.
- **Height:** the AKC standard gives 9.5 to 10 inches, not 9 to 10. The page now
  also gives the Kennel Club's larger figures, 11 to 12 inches and 14 to 16 lb.
- **Lifespan:** 13 to 15 years (AKC), not 12 to 15; the study's median is 14.
- **Energy:** 6/10, not 8, matching the AKC's 3 of 5 and "moderate" exercise.
- Removed unsourced figures: "45 minutes to an hour" of exercise, "1 to 1.5 cups"
  of food a day, and lifetime vet bills of "a few thousand".
- The FAQ answers agreed with each other no better than the article (shedding was
  "lightly" in one place and "moderately" in another). All eleven are rewritten.
- Answers what people search for: hypoallergenic, shedding, the tail, and how to
  tell a Cairn from a Westie.
- New `scripts/apply-breed-rewrite.ts` puts a reviewed draft from
  `data/rewrites/breeds/` into the CMS, refusing if the breed was edited since.

## 2026-12-12 — Server safety: CMS closed, nightly backups, safer publishing

- **CMS closed to the internet.** It answered on the server's public address at
  port 3000, around nginx, which let anyone fake the address the photo identifier
  limits by. It now listens on 127.0.0.1 only, and the firewall allows only SSH,
  HTTP and HTTPS.
- **Nightly backups.** `scripts/backup.sh` (timer at 03:40 UTC) dumps the database,
  proves each dump restores, archives the images weekly, keeps 14 days, and copies
  them off the server once storage keys are in `cms/.env`. Until now every backup
  was made by hand and kept on the same disk.
- **Safer nightly job.** It now runs all six deploy checks, not one, keeps the
  previous build for `scripts/rollback-site.sh`, and emails each publish or failure
  (`scripts/notify.sh`, once `ALERT_EMAIL` is set).
- **Three comparisons a week**, not seven: Monday, Wednesday and Friday. The time
  goes to the breed profiles Google skips, in the order in
  `docs/growth/profile-upgrades.md`.

## 2026-12-07 — Cardigan Welsh Corgi height

- The profile said 10 to 12 inches. The AKC standard gives 10.5 to 12.5, as the
  corgi comparison does. Corrected in the CMS and in the size answer.

## 2026-12-07 — Cardigan vs Pembroke corgi, rewritten

- The page was shown 179 times in 28 days at about position 26, for searches
  asking how the two differ. It barely said. It now opens with the answer, both
  photos and a table from the AKC standards: tail, ears, size, colours, feet.
- Shorter, about 1,000 words instead of 1,860. Claims about what "owners
  describe" and exact time differences are gone, as no source supported them.
- New search title and description. The address is unchanged.
- `docs/growth/indexing-queue.md` updated from Search Console: 13 breeds are now
  indexed, 4 joined, and 11 that Google has just visited are set aside.

## 2026-12-07 — Dog age calculator: lifespans and giant breeds

- **Lifespan:** large and giant dogs were measured against 10 and 8 years. A 2023
  study of 13 million US dogs gives 11.5 and 9.5, so the page told owners their
  dog was further through its life than it is. All four sizes now use the study.
- **Giant breeds, all languages:** 7 human years for each year after the second,
  not 6.5, and senior from six, not five.
- Small, medium and large conversions matched published guidance and are
  unchanged. The page now links its sources and says the senior age is not agreed.

## 2026-12-07 — Pregnancy calculator: window, X-ray and temperature

- **From a mating date, all languages:** the timeline said the window closed on
  day 65 while the dates above it ran to day 68. The window is now 63 ± 7 days
  (Cornell; Merck calls more than 70 prolonged), and the timeline always follows
  it.
- **X-ray to count puppies:** day 55, not 45. Skeletons show from about 45 but
  Merck advises later for the count.
- **Temperature drop:** below 99°F (37.2°C), not 100°F, which is within the
  normal range. Measuring now starts five days before the window opens.
- **Wording:** "puppies from day 58 are generally viable" is gone, as no source
  supported it; early labour means calling the vet. Also corrected: implantation
  day, relaxin test, length of stage one, placentas; large-breed puppy food is
  unsuitable.

## 2026-12-07 — Food calculator: pregnant and nursing dogs

- **Calculator, all languages:** the last three weeks of pregnancy used 1.8
  times the resting requirement, the same as an adult that is not pregnant. The
  AAHA 2021 guidelines give 3.0. Nursing goes from 3.5 to 4.0, the middle of the
  published range. Both are now split into four meals, not two.
- Puppy and adult multipliers matched the Merck Veterinary Manual and are
  unchanged. `src/lib/tools/calories.ts` lists what each source gives.
- **Grams a day** assumed 110 g a cup; now 100 g, and the page says so.
- **Wording:** weight-loss diets need food made for it; hard work can take up to
  eleven times the resting requirement; the translations said dogs vary by 15%,
  Merck says 30%.

## 2026-12-07 — Chocolate calculator: dark chocolate was understated

- **Calculator, widget and all translations:** "Extra dark (70%+)" used 254
  mg/oz. By the Merck Veterinary Manual's rule a 70% bar has 308 and an 85% bar
  374, so doses came out too low. Dark chocolate is now chosen by cocoa
  percentage in three groups, each using the top of its range.
- **Cocoa mulch:** products vary more than tenfold, so it now uses the strongest
  reported (845 mg/oz) instead of 267.
- Milk, white, baking and cocoa powder matched Merck and are unchanged.
- **Wording:** removed a wrong human half-life and "a phone call costs nothing"
  (the poison lines charge). Vomiting may still be induced after a few hours.
  Grapes: a few can be enough, not "a handful". `scripts/check-tools.ts` now
  holds Merck's figures.

## 2026-12-07 — Puppy weights: corrected curves, and a chart for each breed

- **Puppy weight calculator (all languages):** the old curves had puppies
  growing too fast, so predicted adult weights came out too low: by a fifth for
  a medium puppy at 16 weeks. They now come from the WALTHAM growth charts
  (Salt et al. 2017, about 50,000 dogs). The text that quoted the old curves is
  corrected too. `src/lib/tools/puppy-weight.ts` says how they were derived.
- **Breed profiles:** a puppy weight chart from 8 weeks to adult on 199 of 201,
  from the same curves. Poodle and American Eskimo Dog have none, because one
  weight range covers several sizes. The calculator links to every chart.
- **Compare tool:** its script contained `/breeds/${breed.slug}` as link text,
  which Google tried to crawl.

## 2026-12-07 — New Cardigan Corgi and English Toy Spaniel photos

- The old Cardigan photo hid the tail and the old English Toy Spaniel had a
  Cavalier's muzzle. Both are replaced (`cardigan-welsh-corgi.jpg`,
  `english-toy-spaniel.jpg`), with their share and Pinterest images redone. The
  old files stay in the CMS, so existing links to them still work.
- **Photo identifier:** Cardigan/Pembroke and Cavalier/English Toy Spaniel move
  from the text links to the photo pairs, which makes ten.

## 2026-12-07 — One page for working owners; look-alikes; chocolate by weight

- **Full-time workers:** rewritten as "Best Dogs for Full-Time Workers and Busy
  Professionals", with advice by type of job. The old page ranked the Havanese,
  Cavalier and English Toy Spaniel as fine alone for a workday, while their own
  profiles say they are not. Breeds whose profiles warn about being left are now
  listed as ones to avoid. Two busy-professionals roundups redirect to it, and
  the second travel roundup redirects to the first.
- **Teens:** rewritten as "Best Dog Breeds for Teens and High Schoolers". The
  Labrador and Miniature Schnauzer replace the Welsh Springer and American Eskimo.
- `scripts/apply-roundup-rewrite.ts` puts a reviewed file from
  `data/rewrites/roundups/` into the CMS; without `--apply` it only checks.
- **Photo identifier:** eight look-alike pairs with the difference to check, links
  to six more, and what a DNA study of 919 shelter dogs found. Cardigan Corgi and
  English Toy Spaniel are left out of the photo pairs because their photos do not
  show the feature that tells them apart.
- **Chocolate calculator:** a chart of amounts by dog's weight, from the same
  figures as the calculator and checked against it, and a shorter title.

## 2026-12-07 — Studio dogs: a redesign of the site and the calculators

- **Artwork:** 21 studio cut-outs of dogs (made with Higgsfield, `gpt_image_2_6`,
  transparent background) replace the emoji and stock gradients. The masters are
  in `/var/backups/pawlabs/site-art`; `scripts/build-site-art.ts` trims them and
  writes the web sizes to `public/art`. `Art.astro` shows one, `PageStage.astro`
  is the coloured page header with a dog standing on the block below it.
- **Calculators:** answer beside the questions, and a picture of each answer: a
  life track, a growth curve, a bowl per meal, a dose scale, a pregnancy track
  with a calendar download. Pounds or kilograms are chosen by the browser's
  region. The translated pages share the new layout.
- **Fixed, wrong dose after changing units:** ticking "use kilograms" on the
  chocolate calculator worked out a 30 lb dog as 30 kg, showing 4.3 mg/kg instead
  of 9.4, until another field changed. The puppy and food calculators had the
  same fault. `src/lib/tools/units.ts` now converts before recalculating.
- **Age calculator, senior ages:** senior now starts at 5 for giant, 7 for large,
  8 for medium and 10 for small dogs, as the page's FAQ says. It used to be 60% of
  the shortest typical lifespan (3.6, 4.8, 6 and 7.2). "Mature adult" still starts
  at 60% of the senior age, so it moved later too. The translated FAQs now say
  about two-thirds of a typical lifespan instead of a little over half.
- **Fixed, phone menu:** the menu button only worked on the homepage and the
  breed pages. Its script now ships with the nav.
- **Fixed, guides:** the two guides had no heading, paragraph or list styling,
  because those rules were scoped to breed profiles.
- **Fonts:** each weight was a separate copy of the same variable font, so a page
  downloaded it up to eleven times. There is now one file per family and subset;
  a calculator page is about half its former weight. The 22 old
  per-weight files are gone, and `fonts.css` is linked with a version (`?v=2`) so
  browsers holding the old copy do not go looking for them.
- **Share cards:** redrawn with the same dogs. `scripts/generate-og-images.ts`
  now needs `CHROME_BIN` when a card has to be drawn; the cards are committed, so
  a normal build does not.

## 2026-11-30 — Two roundups in Italian; stray subdomains; long headings

- **Italian:** Bing's AI Performance report showed Copilot citing the English
  hot-climates roundup for Italian questions ("razze cani clima caldo"). That
  roundup and the low-grooming one are now also at
  `/it/razze-di-cani-per-climi-caldi` and `/it/razze-di-cani-senza-toelettatura`,
  translated by `scripts/translate-roundup.ts` (which refuses output whose
  headings, paragraphs or numbers differ from the English) and linked to the
  English pages with hreflang. Not yet read by a native speaker.
- **Subdomains:** DNS answers for every `*.pawlabs.org` name and the site used
  to answer them all over HTTPS; Bing had found `sitemap.pawlabs.org`. An nginx
  catch-all (`deploy/nginx-catchall.conf`) now redirects any other hostname to
  `https://pawlabs.org`.
- **Headings:** 21 roundups had their whole opening paragraph inside an `<h2>`.
  Headings over 160 characters are now rendered as paragraphs
  (`src/lib/article-html.ts`); the stored articles are unchanged.

## 2026-11-30 — Smaller photos

Every photo is now also written as WebP at 160, 320, 640 and 1024 px wide
(`public/media-r/`, generated in prebuild), and photo tags carry a `srcset`, so
a browser downloads the size it will show. Photos were 2048 px JPEGs of
350-650 KB wherever they appeared; the breeds listing held 89.5 MB of them and
now needs 1.6-4.6 MB on most screens. `src` still points at the original, so
image URLs already in Google are unchanged.

## 2026-11-30 — Breed standings; comparisons daily

Each breed profile now shows the traits on which it scores above or below most
other breeds, as counts from our own scores with a link to the full ranking.
Search Console had indexed 67 of the 201 profiles; the 134 it had crawled and
not indexed are listed in `docs/growth/indexing-queue.md`, most in-demand first.
The comparison timer runs daily again instead of twice a week: comparisons are
the pages that get indexed and clicked, and 78 look-alike head-to-heads were
queued.

## 2026-11-30 — Photos for every breed

The last 44 breed profiles without a photo now have one, in the same studio
style as the rest, so all 201 breeds have a hero image, an OG card, a share
card and a Pinterest pin. The Pinterest CSV covers all 201 (two files, split
at 200 rows). Prebuild now syncs media from the CMS before it generates OG
cards and pins; before, a newly added photo only got those on the second
build.

## 2026-11-30 — Donations

Bitcoin and Solana addresses on `/donate`, with QR codes rendered at build.
A heart link in the nav, a footer button, a mobile menu entry, and one line
under each calculator and identifier result; no pop-ups. Addresses live in
`data/donate.json` and are validated in prebuild (Bitcoin against its
checksum), and each QR was decoded with a second library to confirm it
carries the address shown.

## 2026-11-30 — AI provider: xAI to Claude

Branch `ai/claude`. Every AI feature now calls Claude (Opus 5.5) through the
official Anthropic SDK instead of xAI's Grok over raw HTTP.

- One client, `cms/src/lib/claude.ts`, used by all six generators and the two
  site scripts. Answers come back as schema-constrained JSON, so the
  fence-stripping and guarded parsing are gone. Refusals and truncated
  answers are errors, never half-parsed content.
- Modules renamed off the provider: `generate-breed`, `generate-comparison`,
  `generate-roundup`, `generate-quiz-questions`, `quiz-match`,
  `breed-identify`.
- Prompts: the writer personas that claimed years of hands-on experience
  ("you've trained dogs professionally for 15 years") are replaced by an
  editor working from breed standards. That persona is where the invented
  first-person anecdotes came from.
- Photo identifier, same 40 labelled photos: correct breed first 80% of the
  time (was 53%), in the top three 98% (was 78%); median 3.5s (was 2.6s);
  about 1.1 cents a photo (was 0.5).
- Privacy policy names Anthropic as the AI processor.
- Needs `ANTHROPIC_API_KEY` in `cms/.env`. `CLAUDE_MODEL` changes the model
  without a deploy. `XAI_API_KEY` is no longer read.

## 2026-11-30 — Growth

Branch `growth/front-door`. Fifteen days of logs and Search Console showed
37 Google clicks in 28 days, the photo identifier used 16 times and the quiz
completed 7 times: the features that could spread were not being reached.
The plan, the numbers and what to measure are in `docs/growth/README.md`.

- **The identifier leads.** Primary button on the homepage, a band at the top
  of every breed page, and picking a photo there opens the identifier already
  working on it. Results can make a "photo guess vs DNA test" card.
- **Chocolate checker widget** at `/embed/chocolate`, for vets, rescues and
  local news ahead of Christmas; `/embed` now covers both widgets.
- **Five calculators in Spanish, German, French, Portuguese and Hebrew**: 25
  pages under `/es/`, `/de/`, `/fr/`, `/pt/`, `/he/`, metric, sharing the
  English calculators' arithmetic. No country-specific phone numbers.
- **`/llms.txt`** and **a full ranked page per trait** (14) under
  `/data/breed-trait-rankings/`.
- **A Pinterest pin per breed** (157; 44 breeds have no photo) and a
  bulk-upload CSV in `docs/growth/pinterest/`.
- **Head-to-heads only for breeds people confuse.** 92 curated pairs in
  `data/lookalike-pairs.json`; the picker had been writing "Cane Corso vs
  Siberian Husky". Style weights rebalanced towards them.
- Outreach drafts for the parts code cannot do: `docs/growth/outreach.md`.
- New check: `check:translations`.

## 2026-10-25 — Content quality

Branch `content/quality-fixes`, deployed 25 Oct. The CMS changes (profile
rewrites, three comparison merges) were rehearsed on a copy of the database
before being applied; backup in /var/backups/pawlabs/.

### Invented first-person experience removed
All 201 breed profiles were written as an owner's memoir — "I've watched a
Cavalier curl up on a toddler's lap" — beside a disclosure that they were
drafted with AI assistance. 6,140 first-person hits in 2,561 paragraphs (201
articles, 77 histories) are rewritten to zero: anecdotes deleted, every fact,
figure and warning kept, nothing added. 2,546 paragraphs passed an automated
edit plus an independent review pass; 15 were edited by hand. Comparisons, FAQ
answers, quick answers, trait scores and the AI disclosure are untouched.

`npm run check:first-person` now runs first in prebuild and fails the build on
any first-person experience claim; the breed, comparison and roundup
generators reject such drafts, and the FAQ generator forbids them.

### Duplicate comparisons
Four duplicates now 301 to the page they repeat (34 redirects in total), and
are gone from the sitemap and every listing. Their unique breed sections
(Husky, Chinook, Giant Schnauzer, Portuguese Water Dog; Plott and Pharaoh
Hounds; Bichon Frise) were moved into the pages they redirect to. The generator refuses a draft
whose lineup overlaps a published page by 60% or more, or whose topic matches
one; rejections are logged on the plan item. Nine further overlapping pairs are
reported, not changed.

### Sitemap
The twice-weekly job skipped prebuild, so the pages it generated had no
lastmod. It now runs the full prebuild and swaps a build in only if
seo-verify passes. The sitemap index's lastmod is the newest content date,
not the build time.

### IndexNow
Every run submitted all ~260 URLs as changed: the state fingerprint was
size:mtime, and every build rewrites every file. It is now a hash of the page
with the per-build noise removed (`/_astro/` bundle URLs, the newsletter
form's random id), so two builds of the same content submit nothing. The
state was reseeded from the live build on 25 Oct; the rankings page's
"Invalid Date" fix was submitted on its own.

### Also
- One BreadcrumbList per page; a structured-data check over the build.
- "Powered by PawLabs" inside the embed widget; /embed pitched to bloggers,
  rescues and breed clubs.
- New: /data/breed-trait-rankings and /data/breed-trait-scores.csv, the data
  under CC BY 4.0.
- New checks: `check:structured-data`, `check:trait-csv`, `check:links`.

## 2026-10-19 — Indexing recovery

Response to the Search Console drop (indexed 345 → 284, impressions −41%,
average position 37.2 → 41.4 over seven days).

### Audit first

The suspected cause — breed pages, roundups or tools accidentally carrying
`noindex` — did not hold. Every `/breeds/*`, every roundup and every `/tools/*`
page returns `index, follow`, verified in the build and live. Only two noindex
rules exist on the site, both deliberate: the 201 quiz result pages and the
embed widget. Search Console's "excluded by noindex" count is the quiz result
pages being recrawled, and will keep climbing toward 201.

The sitemap falling from ~389 to 261 and `/compare` from 64 to 47 were both
deliberate and already approved: 201 quiz result pages excluded from the
sitemap, 27 thin comparisons retired with 301s.

### Fixed

- **The generator was publishing duplicates.** The last three articles were
  re-draws of angles already covered, one with a byte-identical title. The
  planner learned which angles were taken from `content-plan` rows alone, and
  five articles predate that collection. It now also reads the published
  articles themselves. The three duplicates 301 to the originals they
  duplicated; nothing is unpublished or deleted.
- **The sitemap claimed every page changed on every build.** All 261 entries
  carried the build timestamp as `lastmod`. Real dates now come from the CMS
  record, the FAQ file's git history, or the source file's last commit, and
  span nine distinct days instead of one.
- **201 parameter URLs removed.** Breed breadcrumbs linked to `/breeds?type=dog`
  from every breed page, in the visible trail and the BreadcrumbList markup.
  With one species on the site the level said nothing. It returns automatically
  if cat breeds are added.
- **Titles and descriptions rewritten** for the six pages earning impressions
  without clicks: Rottweiler, Jack Russell Terrier, German Shorthaired Pointer,
  Belgian Sheepdog, the puppy weight calculator (its description was 196
  characters and had been truncating since it was written) and the toddlers
  roundup. All titles now 48–56 characters, all descriptions 143–155.
- **Homepage block renamed** from "More comparisons" to "Latest comparisons",
  with published dates on both comparison blocks. The ordering was always
  newest-first; without dates, a block showing items 7–12 looked stale.

### Added

- `scripts/seo-verify.ts` — gates a deploy on the invariants that broke this
  round: nothing indexable is noindexed, every sitemap URL exists and is
  indexable and canonical, canonicals self-reference, no internal link points
  at a retired page.
- `scripts/compute-lastmod.ts` — real modification dates, run in prebuild.
- `deploy/nginx-canonical-host.conf` — **applied 23 Oct.** www and
  trailing-slash variants now each 301 to the canonical URL in a single hop,
  removing three duplicate URLs per page. `deploy/nginx-pawlabs.org.conf` is a
  copy of the live server config.

### Counts

|                   | before | after |
|-------------------|--------|-------|
| Indexable pages   | 264    | 261   |
| Noindex pages     | 202    | 202   |
| Sitemap URLs      | 264    | 261   |
| Redirects (301)   | 27     | 30    |
| Redirect chains   | 0      | 0     |
| Sitemap lastmod   | 1 day  | 9 days |

### Still open

- `/guides` has no index page and returns 404 to anyone trimming the URL.
- `/guides/golden-retriever-essentials` is requested but has never existed in
  this repo; source unknown.
