# Growth playbook

Written 30 November 2026, from fifteen days of server logs and Search Console.


**Count everything at once:** `npx tsx scripts/growth-report.ts` prints visitors by source, tagged
links, printable downloads and breed page visitors who opened a head-to-head, each against
its target. It also saves the daily totals on the server, because the logs go back only two
weeks: run it at least every ten days. Visits by the owner are counted too, so the first
Facebook numbers include our own checks.

**Meta's assistant uses the fireworks guide (found 28 December 2026).** A program calling itself
HatchFeed, which other sites link to Meta's assistant Muse, opened it 4,450 times from 23 to 28
December to build link cards. Meta has not documented it. One visitor at most landed on the guide
with no source in that time, so people get the answer without clicking. Since the afternoon of
28 December the card offers what an answer cannot: the one-page plan to print. The report counts
cards and landings.
- **Target:** ten or more landings or sheet downloads together from 29 December to 1 January.
- **Read on 2 January 2027: missed.** The assistant built 1,477 cards in those four days (805, 410,
  226, 36). One visitor landed on the guide with no source, and that one looks automated. People
  downloaded the sheet four times, all four from Google through the guide on fireworks fear by breed,
  none through the card. The report says six downloads because a crawler took both versions.
- **So being used by the assistant did not bring visitors.** Leave cards alone for the other pages.
  Few would have gained anyway: the next page it used most, the puppy plan, had 34 cards.
- **What did work:** a printable sheet linked from a page Google sends people to.

**Search review, 2 January 2027.** Google clicks went from a handful a day to about 30 on 31 December. Most came
from two places: firework searches, where the breed table is shown around second, and the Xoloitzcuintli profile,
shown first for word-game searches such as "animal starting with x". Firework traffic will fall away now.
Google has 235 pages in its index and leaves out 443.
- **Built for it:** [Dog breeds A to Z](https://pawlabs.org/guides/dog-breeds-a-to-z). Goal: 20 visitors from
  Google by 2 February. Fewer: make no more pages for word games.
- **A storm plan to print** on the thunder guide, because four of the first fireworks sheets went to people
  Google had sent to the breed table. Goal: 10 downloads by 30 April, as storms are rare in January.
- **Winning breeds' profiles** now link to the Westminster page.
- **AdSense: do not reapply yet.** Two good days around New Year prove nothing. Look again in mid-February, and
  reapply if Google still sends ten or more people a day without the firework pages.
- **The report** now leaves out crawlers that pretend to be browsers. Puppy plan downloads fell from 4 to 2.

**Lookalike breeds, 2 January 2027.** Over 28 days, pages about two similar, less common breeds sat on Google's first
page and got clicks: American Water Spaniel or Boykin (4 clicks from 130 views), Malinois or Tervuren (3 from 188),
Chihuahua or Papillon (6 from 197). The broad "best dogs for" lists were shown more and clicked less: full-time workers
1 from 587, teenagers 0 from 430. So:
- **Built:** [Dog breeds that look alike](https://pawlabs.org/guides/dog-breeds-that-look-alike), 22 pairs with the one
  thing to check, linked from every two-breed comparison. Goal: 20 visitors from Google by 13 February.
- **Five new comparisons:** Norfolk or Norwich, Lakeland or Welsh, Ibizan or Pharaoh, American English or Treeing Walker
  Coonhound, Komondor or Puli. Goal: three of the five with a Google click by 28 February. If they miss it, go back to
  the automatic job's three a week and write no extra ones.
- **The queue:** the next 13 pairs for the automatic job are the less common lookalikes.
- **Six more pairs, same day,** for pages close to Google's first page: the two water dogs, the two German pointers,
  Tervuren or Groenendael, Airedale or Irish Terrier, Flat-Coat or Golden, Redbone or Ridgeback.
- **Two sections people search for:** "Long-haired Chihuahua or Papillon?" and how to tell the two water dogs apart, from
  the Royal Kennel Club standards. Goal: both pages on Google's first page for those searches by 28 February. On
  2 January they stood at about 13 to 17 and 15 to 20.
- **Cirneco dell'Etna or Pharaoh Hound** moved to the front of the writing queue, as Google already tries to show us for it.
- **No more "best dogs for" lists** for growth.

**Google's AI answers, 2 January 2027.** Search Console now counts them: 40 of our 133 clicks in 28 days and 3,530 views,
almost all since 28 December. The fireworks table brought 17 and the Xoloitzcuintli 7, then Malinois or Tervuren and
Chihuahua or Papillon 2 each. So tables of our own figures and clear answers on rare breeds are what gets quoted. Look
again on 28 January, when the New Year peak is out of the 28 days. The report: Search Console, Performance,
Generative AI.

**No daily news section (decided 29 December 2026).** Rewriting other sites' stories every day is what
Google's spam rules warn about, and AdSense has already refused us for low value content. We publish
our own figures just before big dog events instead, when people are searching:

| Event | Date | Our page |
|---|---|---|
| Westminster | 30 January to 2 February 2027 | [Which breeds win](https://pawlabs.org/guides/westminster-winners-by-breed), live 29 December |
| Crufts | 4 to 7 March 2027 | No page, decided 2 January: see below |
| American Kennel Club ranking | About mid-March 2027 | Update the most popular breeds page the same day |

**Crufts.** Winners and registrations can be matched for all 46 winning breeds, but only with registrations
from 2016 on, and the Kennel Club's [terms](https://www.royalkennelclub.com/policies/terms-and-conditions/) bar
republishing its figures or using them commercially without permission. A list of winners alone is already on
the Crufts site. Build it only if the Kennel Club says yes in writing.

After Westminster: add the winner and its rank to `scripts/build-westminster.py`, run it, and reread
the page's sentences. Goal: 50 visits to the page between 25 January and 5 February. Fewer means the
Crufts page is not worth building.

## Where things stood

| | |
|---|---|
| Google clicks, 28 days | 37 |
| Photo identifier used, 15 days | 16 |
| Quiz completed, 15 days | 7 |
| Visits from ChatGPT links, 15 days | 17 |
| Pinterest: pages crawled / visits sent | 610 / 4 |
| Sites embedding a widget | 0 |

The site cannot spread until people reach the parts that spread. The one
feature whose result people share unprompted is the photo identifier, because
it is about their own dog. About four in ten people who open it use it.

## What was built

1. **The identifier is the way in.** Primary button on the homepage; a band at
   the top of every breed page; picking a photo there opens the identifier with
   the analysis running. Results can make a "photo guess vs DNA test" card.
2. **Chocolate checker widget** at `/embed/chocolate`, with copyable code on
   `/embed`. The puppy weight widget at `/embed/puppy-weight` followed on
   26 December 2026.
3. **Five calculators in five languages** under `/es/`, `/de/`, `/fr/`, `/pt/`,
   `/he/`.
4. **For AI assistants:** `/llms.txt` and a full ranked page per trait under
   `/data/breed-trait-rankings/`.
5. **Pinterest:** a pin per breed (201) and a bulk-upload CSV.
6. **The comparison generator** now only writes head-to-heads for breeds people
   confuse (`data/lookalike-pairs.json`).

## What only you can do

Code cannot seed a community. These need a real person with a real account.

- **Post the identifier where dog people already are.** Drafts in
  [outreach.md](outreach.md). Read each community's rules first; several ban
  self-promotion, and a removed post helps nobody. Say you built it.
- **Send the chocolate widget before mid-December.** "My dog ate chocolate"
  peaks in the last ten days of December. Drafts in [outreach.md](outreach.md).
- **Pins uploaded** (about 2026-12-13, when Pinterest's crawler fetched about 2,500 pin images and pages in a day). Pin links carry `?from=pinterest`, so visits from pins can be counted in the nginx log.
  On 2026-12-17 the board had 100 of the 201 pins (99 published, the Saluki scheduled). `pinterest/breed-pins-missing.csv` holds the other 101, seven a day from 2026-12-18 to 2027-01-01.
- **Have a native speaker read the Hebrew pages.** They were translated
  carefully but not checked by a Hebrew-speaking vet or editor.

## Uploading the pins

1. The pins must be live first: the CSV points at `https://pawlabs.org/pins/breeds/<slug>.jpg`.
2. In Pinterest, create a board called **Dog Breeds** (or regenerate the CSV
   with your board's name: `npm run pins:csv -- --board="Your Board"`).
3. Pinterest → Create → **Bulk create Pins** → upload
   `docs/growth/pinterest/breed-pins-1.csv` (200 pins), then
   `breed-pins-2.csv` (the last one). The files are split at 200 rows.
4. The CSV schedules seven a day from its start date. If that date has passed,
   regenerate: `npm run pins:csv -- --start=YYYY-MM-DD`.

Every published breed has a photo and a pin since 2026-11-30. A breed added
later gets its pin in the next build once it has a photo in the CMS; rerun
`npm run pins:csv` afterwards for an upload file that includes it.

## Uploading the fireworks and thunder pins

**Not recommended since 2026-12-24:** pins bring almost no visits (about eight people in 15 days, against 10,100 monthly views, checked 26 December). If they
are not up yet, leave them. See [the growth plan](plan-2026-12-24.md).

`pinterest/noise-pins.csv` has 65 pins, one per breed, ten a day from 25 to 31
December 2026, on the same **Dog Breeds** board. Upload it the same way. If the
start date has passed: `npx tsx scripts/generate-noise-cards.ts --csv --start=YYYY-MM-DD`.

## What to measure

Give it thirty days, then look at:

- **Identifier uses per day.** Target: 50. `breed_id_upload` in Analytics.
- **Where they came from.** `breed_id_quick_pick` by `source`: `home-hero` or
  `breed-profile`. Links carry `?from=`.
- **Share rate.** `breed_id_share` ÷ `breed_id_result`. This is the number that
  says whether there is a loop at all. Under 5%, the result is not worth
  sharing yet; over 15%, pour traffic in.
- **DNA cards made.** `breed_id_dna_card`.
- **Widget embeds.** Requests for `/embed/chocolate` or `/embed/puppy-weight` with an outside referrer.
- **Translated pages.** Search Console → Pages, filter `/es/`, `/de/`, `/fr/`,
  `/pt/`, `/he/`. Expect weeks before impressions.

## Not done, on purpose

- No new features beyond these, and no more roundups. Until the identifier has
  fifty uses a day there is nothing to measure a loop on.
- No quiz work: seven completions in fifteen days is a traffic problem first.

## Puppy plan printable (live 25 December 2026)

Page: `/guides/puppy-first-year-plan`. Files: `/downloads/pawlabs-puppy-plan-a4.pdf` and `-letter.pdf`. Text lives in
`src/lib/puppy-plan.ts`; after changing it, run `scripts/generate-puppy-plan.ts` and commit the PDFs.

Test: 30 downloads by people. Count them from the server log, one per visitor, leaving out bots and our own checks:

    zcat -f /var/log/nginx/access.log* | grep "GET /downloads/pawlabs-puppy-plan" | grep -viE "bot|crawl|spider|curl|headless" | awk '{print $1}' | sort -u | wc -l

**Download card on breed and comparison pages (30 December 2026).** In 15 days, 176 people saw a breed page and 87 a comparison
page (some saw both). At most 15 of them opened the plan, and one downloaded it. The newsletter box at the bottom of those pages had no
sign-ups in that time, so `src/components/PuppyPlanPromo.astro` took its place there, with the PDFs one click away. The
box stays on the homepage and the two list pages. Read it on 13 January with the shadow question: the report shows how many downloads came
straight from these pages. If there are fewer than five, the plan is not what these readers want: stop promoting it and drop
the idea of a paid version.

## Fireworks night sheet (26 December 2026)

A one-page PDF on `/guides/dogs-and-fireworks#print`, in `public/downloads/pawlabs-fireworks-night-*.pdf`. Its text is in
`scripts/generate-fireworks-sheet.ts` and repeats advice from that guide only. Count downloads as for the puppy plan, with
`pawlabs-fireworks-night` in the pattern. The two fireworks guides lead the list in `src/lib/guides.ts` until early January;
put the puppy plan back on top then.

Its Pinterest pin is `public/pins/fireworks-night.jpg`, drawn by the same script with `--pin`. Upload
`pinterest/printable-pins.csv` for both printables: the fireworks pin has no date, so it goes out at once, and the puppy
plan follows on 2 January. Uploaded on 26 December 2026.
The fireworks pin has been live since 27 December 2026. The Pinterest profile got the new logo and the TikTok bio the same day.

## Most popular breeds by year (26 December 2026)

`/guides/most-popular-dog-breeds-by-year` is the home of the breed race video, with the
top ten for every year from 1970 and a "year you were born" picker. The data file is built
by `scripts/build-breed-popularity.py`, which checks 1970 to 2005 against the source.
When the AKC publishes a new ranking, add the year to
`docs/growth/video/breed-race-ranks.json`, run the script and update the years in the text.

Shared years carry `?from=share-year`. Count them with:

    zcat -f /var/log/nginx/access.log* | grep "from=share-year" | grep -viE "bot|crawl|spider|facebookexternal|curl|headless" | awk '{print $1}' | sort -u | wc -l

## Search Console, read on 28 December 2026

28 days to 26 December: 80 clicks (37 in the 28 days before) and 27,100 views.

- **Leave out "age calculator of dog".** It made 8,028 of those views at position
  2.9: all on desktop, scattered over many countries, no clicks. That is a robot,
  so the calculator is not a near miss. Real views are nearer 19,000, and the
  average position looks better than it is.
- **Leave out "best dog breeds for baristas" and the like** (freelancers, back
  sleepers, "best newt breeds for toddlers"). A tool is making those up. Do not
  build pages for them.
- **Google's AI answers** (Performance, Generative AI): 14 of the 80 clicks from
  1,130 views. Views went from 24 on 22 December to 124 on 26 December, 70% on
  phones, mostly the US and UK, over 85 pages. Head-to-heads and the breed-group
  rankings got most of the clicks.
- **Head-to-heads:** 13 clicks from 31 pages. The nine where both dogs are popular
  got 1; the 21 with a lesser-known dog got 12. Small numbers, so treat it as a
  lean, not a rule. The four queued pairs with two popular dogs now go last.

Read again on 4 January: are AI views still above 100 a day, and do they bring clicks?

## Puppy reminders by email

A birth date and an address on the puppy plan page and the puppy weight calculator bring up to seven emails timed to the puppy's age. People who sign up there get nothing else. Count sign-ups in Brevo: contacts with `PUPPY_BORN` set.

**Rule:** fewer than five sign-ups from other people six weeks after launch, and the box comes off the calculator and moves to the foot of the plan page. Ten or more, and it also goes on the breed weight charts.
